<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = $_POST['name'];
    $phone = $_POST['phone'];
    $service = $_POST['service'];

    // This saves the data into a simple text file on your computer
    $data = "Name: $name | Phone: $phone | Service: $service" . PHP_EOL;
    file_put_contents('log.txt', $data, FILE_APPEND);
    
    echo "Data Logged Successfully";
}
?>