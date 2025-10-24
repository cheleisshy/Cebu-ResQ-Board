<?php
include('db_connect.php');

if ($_SERVER["REQUEST_METHOD"] == "POST") {
  $username = $_POST['uname'];
  $password = $_POST['psw'];

  $sql = "SELECT * FROM users WHERE username='$username'";
  $result = $conn->query($sql);

  if ($result->num_rows > 0) {
    $row = $result->fetch_assoc();
    if (password_verify($password, $row['password'])) {
      echo "<script>alert('Welcome, $username!'); window.location.href='e-hotlines.html';</script>";
    } else {
      echo "<script>alert('Incorrect password'); window.history.back();</script>";
    }
  } else {
    echo "<script>alert('Username not found'); window.history.back();</script>";
  }
}
$conn->close();
?>