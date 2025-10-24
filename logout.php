<?php
// logout.php
session_start();          // Start the session
session_unset();          // Remove all session variables
session_destroy();        // Destroy the session

// (Optional) Clear any cookies used for login
if (isset($_COOKIE[session_name()])) {
    setcookie(session_name(), '', time() - 3600, '/');
}

// Redirect to your "Stay Safe" page
header("Location: stay-safe.html");
exit();
?>