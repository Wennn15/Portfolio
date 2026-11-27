<?php
session_start();
header('Content-Type: application/json; charset=utf-8');

function respond(int $status, array $data): void
{
    http_response_code($status);
    echo json_encode($data);
    exit;
}

if (!isset($_SESSION['parentID']) || !ctype_digit((string) $_SESSION['parentID'])) {
    respond(401, ['error' => 'Please log in with a parent account to link a student.']);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['error' => 'Use the form to link a student account.']);
}

try {
    $data = json_decode(file_get_contents('php://input'), true, 512, JSON_THROW_ON_ERROR);
} catch (JsonException $exception) {
    respond(400, ['error' => 'The submitted data is not valid. Please try again.']);
}

$studentID = filter_var($data['studentID'] ?? null, FILTER_VALIDATE_INT, [
    'options' => ['min_range' => 1]
]);
$studentPW = $data['studentPW'] ?? null;

if ($studentID === false || $studentID === null || !is_string($studentPW) || $studentPW === '') {
    respond(400, ['error' => 'Enter the student ID and password to confirm the link.']);
}

ob_start();
require 'config.php';
ob_clean();

$parentID = (int) $_SESSION['parentID'];

try {
    $con->begin_transaction();

    $studentQuery = $con->prepare(
        'SELECT studentID, parentID FROM student WHERE studentID = ? AND studentPW = ? FOR UPDATE'
    );
    if (!$studentQuery) {
        throw new mysqli_sql_exception($con->error, $con->errno);
    }

    $studentQuery->bind_param('is', $studentID, $studentPW);
    $studentQuery->execute();
    $student = $studentQuery->get_result()->fetch_assoc();
    $studentQuery->close();

    if (!$student) {
        $con->rollback();
        respond(403, ['error' => 'The student ID or password is incorrect.']);
    }

    if ($student['parentID'] !== null && (int) $student['parentID'] !== $parentID) {
        $con->rollback();
        respond(409, ['error' => 'This student account is already linked to another parent.']);
    }

    if ($student['parentID'] === null) {
        $linkQuery = $con->prepare('UPDATE student SET parentID = ? WHERE studentID = ? AND parentID IS NULL');
        if (!$linkQuery) {
            throw new mysqli_sql_exception($con->error, $con->errno);
        }

        $linkQuery->bind_param('ii', $parentID, $studentID);
        $linkQuery->execute();
        if ($linkQuery->affected_rows !== 1) {
            $linkQuery->close();
            throw new mysqli_sql_exception('Student account could not be linked.');
        }
        $linkQuery->close();
    }

    $con->commit();
    $con->close();

    respond(200, [
        'success' => true,
        'studentID' => $studentID,
        'message' => $student['parentID'] === null
            ? 'Student account linked successfully.'
            : 'This student account is already linked to your parent account.'
    ]);
} catch (mysqli_sql_exception $exception) {
    $con->rollback();
    error_log('Unable to link Quizling student account: ' . $exception->getMessage());
    respond(500, ['error' => 'Unable to link the student account right now. Please try again.']);
}
