<?php
header('Content-Type: application/json');
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = isset($_POST['name']) ? $_POST['name'] : '';
    $phone = isset($_POST['phone']) ? $_POST['phone'] : '';
    $email = isset($_POST['email']) ? $_POST['email'] : '';
    $make = isset($_POST['make']) ? $_POST['make'] : '';
    $model = isset($_POST['model']) ? $_POST['model'] : '';
    $vtype = isset($_POST['vtype']) ? $_POST['vtype'] : '';
    $services = isset($_POST['services']) ? $_POST['services'] : '';
    $budget = isset($_POST['budget']) ? $_POST['budget'] : '';
    $message = isset($_POST['msg']) ? $_POST['msg'] : '';
    $source = isset($_POST['source']) ? $_POST['source'] : '';

    $emailBody = "New Enquiry from $name\n\n";
    $emailBody .= "Phone: $phone\n";
    $emailBody .= "Email: $email\n";
    $emailBody .= "Vehicle: $make $model ($vtype)\n";
    $emailBody .= "Services: $services\n";
    $emailBody .= "Budget: $budget\n";
    $emailBody .= "Message: $message\n";
    $emailBody .= "Source: $source\n";

    // Save to log file backup
    file_put_contents('log.txt', "---" . PHP_EOL . $emailBody . PHP_EOL, FILE_APPEND);
    
    // Send email to owner
    $to = "limboperformance@gmail.com";
    $subject = "New Enquiry from $name";
    $headers = "From: no-reply@limboautomotive.com";
    if (!empty($email)) {
        $headers .= "\r\nReply-To: $email";
    }

    $mailSuccess = @mail($to, $subject, $emailBody, $headers);
    echo json_encode(["status" => "success", "mailSent" => $mailSuccess]);
} else {
    echo json_encode(["status" => "error", "message" => "Invalid request"]);
}
?>