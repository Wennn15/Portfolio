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
    respond(401, ['error' => 'Please log in with a parent account to view results.']);
}

ob_start();
require 'config.php';
ob_clean();

$parentID = (int) $_SESSION['parentID'];

if (!isset($_GET['studentID'])) {
    $studentsQuery = $con->prepare(
        'SELECT studentID, studentName FROM student WHERE parentID = ? ORDER BY studentName, studentID'
    );
    if (!$studentsQuery) {
        error_log('Unable to prepare Quizling linked-student lookup: ' . $con->error);
        respond(500, ['error' => 'Unable to load linked student accounts right now. Please try again.']);
    }

    $studentsQuery->bind_param('i', $parentID);
    $studentsQuery->execute();
    $students = $studentsQuery->get_result()->fetch_all(MYSQLI_ASSOC);
    $studentsQuery->close();
    $con->close();

    respond(200, ['success' => true, 'students' => $students]);
}

$studentID = filter_input(INPUT_GET, 'studentID', FILTER_VALIDATE_INT, [
    'options' => ['min_range' => 1]
]);

if ($studentID === false || $studentID === null) {
    respond(400, ['error' => 'Enter a valid student ID.']);
}

$studentQuery = $con->prepare('SELECT studentID FROM student WHERE studentID = ? AND parentID = ?');
if (!$studentQuery) {
    error_log('Unable to prepare Quizling parent/student lookup: ' . $con->error);
    respond(500, ['error' => 'Unable to load quiz results right now. Please try again.']);
}

$studentQuery->bind_param('ii', $studentID, $parentID);
$studentQuery->execute();
$studentResult = $studentQuery->get_result();
$student = $studentResult->fetch_assoc();
$studentQuery->close();

if (!$student) {
    respond(404, ['error' => 'That student is not linked to your parent account.']);
}

$attemptQuery = $con->prepare("
    SELECT
        a.attemptID,
        a.studentID,
        a.quizID,
        DATE_FORMAT(a.attemptTimestamp, '%Y-%m-%d') AS date,
        DATE_FORMAT(a.attemptTimestamp, '%H:%i:%s') AS time,
        a.score,
        a.durationTaken AS duration
    FROM attempt a
    WHERE a.studentID = ?
    ORDER BY a.attemptTimestamp DESC
");

if (!$attemptQuery) {
    error_log('Unable to prepare Quizling attempt lookup: ' . $con->error);
    respond(500, ['error' => 'Unable to load quiz results right now. Please try again.']);
}

$attemptQuery->bind_param('i', $studentID);
$attemptQuery->execute();
$attemptResult = $attemptQuery->get_result();
$attempts = $attemptResult->fetch_all(MYSQLI_ASSOC);
$attemptQuery->close();
$con->close();

respond(200, [
    'success' => true,
    'message' => count($attempts) > 0 ? '' : 'No quiz attempts found for this student yet.',
    'data' => $attempts
]);
