<?php

require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$user = \App\Models\User::first();
$token = $user->createToken('test')->plainTextToken;

$client = new \GuzzleHttp\Client();
try {
    $res = $client->post('http://localhost:8000/api/messages', [
        'headers' => [
            'Authorization' => 'Bearer ' . $token,
            'Accept' => 'application/json',
        ],
        'json' => [
            'receiver_id' => 2,
            'message' => 'hello test',
        ]
    ]);
    echo "Success: " . $res->getBody();
} catch (\GuzzleHttp\Exception\ClientException $e) {
    echo "Error: " . $e->getResponse()->getBody()->getContents();
}
