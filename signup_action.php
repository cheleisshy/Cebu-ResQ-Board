<?php
include('db_connect.php');

if ($_SERVER["REQUEST_METHOD"] == "POST") {
  $fullname = $_POST['fname'];
  $username = $_POST['uname'];
  $email = $_POST['email'];
  $password = password_hash($_POST['psw'], PASSWORD_DEFAULT);

  $sql = "INSERT INTO users (fullname, username, email, password)
          VALUES ('$fullname', '$username', '$email', '$password')";

  if ($conn->query($sql) === TRUE) {
    echo "<script>alert('Account successfully created!'); window.location.href='log-in.html';</script>";
  } else {
    echo "Error: " . $conn->error;
  }
}
$conn->close();
?>