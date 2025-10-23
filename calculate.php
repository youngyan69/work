<?php
header("Content-Type: application/json");


error_reporting(0);
ini_set('display_errors', 0);

$input = json_decode(file_get_contents("php://input"), true);
$displayvalue = $input["expr"] ?? "";
$result = null;


if (preg_match('#^[0-9+\-*/().\s]+$#', $displayvalue)) {
    try {
        
        $result = eval("return ($displayvalue);");
echo json_encode(['result' => $result]);

    } catch (Throwable $e) {
        
        echo json_encode(['error' => 'Invalid expression']);
    }
} else {
    echo json_encode(['error' => 'Invalid characters in input']);
}
?>