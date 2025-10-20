<?php

header("Content-Type: application/json");


$input = json_decode(file_get_contents("php://input"), true);
$displayvalue = $input["expr"] ?? "";
$result = null;


try {
    // Only allow digits, operators, parentheses, and spaces
    if (preg_match('/^[0-9+\-*/().\s]+$/', $displayvalue)) {

        try{
$result = eval("return $displayvalue;");
echo json_encode(['result' => $displayvalue]);
        }
catch (Throwable $e) {
    echo json_encode(['error' => 'Invalid expression']);
     $result = "Error: " . $e->getMessage();
}
  
 
}
}

echo json_encode(["result" => $result]);
?>

