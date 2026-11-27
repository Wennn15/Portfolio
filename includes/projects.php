<?php
declare(strict_types=1);

$projects = [
    [
        'slug' => 'quiz-website',
        'title' => 'Quiz Website',
        'label' => 'Web development coursework',
        'summary' => 'A quiz website developed using HTML, CSS, JavaScript, and PHP.',
        'stack' => ['HTML', 'CSS', 'JavaScript', 'PHP'],
    ],
    [
        'slug' => 'fitness-website',
        'title' => 'Fitness Website',
        'label' => 'Web development coursework',
        'summary' => 'A fitness website developed using HTML, CSS, JavaScript, and PHP.',
        'stack' => ['HTML', 'CSS', 'JavaScript', 'PHP'],
    ],
    [
        'slug' => 'hostel-management-system',
        'title' => 'Hostel Management System',
        'label' => 'Software engineering coursework',
        'summary' => 'A hostel management system developed using Java.',
        'stack' => ['Java'],
    ],
    [
        'slug' => 'e-library-management-system',
        'title' => 'E-Library Management System',
        'label' => 'Database coursework',
        'summary' => 'An e-library management system developed using MySQL.',
        'stack' => ['MySQL'],
    ],
    [
        'slug' => 'ai-chatbot',
        'title' => 'AI Chatbot',
        'label' => 'Coursework',
        'summary' => 'An AI chatbot developed using Chatfuel.',
        'stack' => ['Chatfuel'],
    ],
    [
        'slug' => 'computer-company-system',
        'title' => 'Computer Company System',
        'label' => 'Programming coursework',
        'summary' => 'A computer company system developed using Python.',
        'stack' => ['Python'],
    ],
];

function find_project(array $projects, string $slug): ?array
{
    foreach ($projects as $project) {
        if ($project['slug'] === $slug) {
            return $project;
        }
    }

    return null;
}
