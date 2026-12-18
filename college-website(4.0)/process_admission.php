<?php
require_once "db.php";

function sanitizeInput($data) {
    return trim($data);
}

$errors = [];
$success = false;
$student_name = "";
$roll_number = "";
$email = "";
$mobile = "";
$gender = "";
$course = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $student_name = sanitizeInput($_POST["student_name"] ?? "");
    $roll_number  = sanitizeInput($_POST["roll_number"] ?? "");
    $email        = sanitizeInput($_POST["email"] ?? "");
    $mobile       = sanitizeInput($_POST["mobile"] ?? "");
    $gender       = sanitizeInput($_POST["gender"] ?? "");
    $course       = sanitizeInput($_POST["course"] ?? "");

    if (strlen($student_name) < 3) {
        $errors[] = "Full Name is required and must be at least 3 characters.";
    }
    if ($roll_number === "") {
        $errors[] = "Roll Number is required.";
    }
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Please enter a valid Email Address.";
    }
    if (!preg_match("/^[0-9]{10}$/", $mobile)) {
        $errors[] = "Mobile Number must be exactly 10 digits.";
    }
    if ($gender === "") {
        $errors[] = "Please select a Gender.";
    }
    if ($course === "") {
        $errors[] = "Please select a Course / Branch.";
    }

    if (empty($errors)) {
        $stmt = $conn->prepare(
            "INSERT INTO admissions (student_name, roll_number, email, mobile, course, gender) VALUES (?, ?, ?, ?, ?, ?)"
        );
        if ($stmt) {
            $stmt->bind_param("ssssss", $student_name, $roll_number, $email, $mobile, $course, $gender);
            if ($stmt->execute()) {
                $success = true;
            } else {
                $errors[] = "Failed to save admission record. Please try again.";
            }
            $stmt->close();
        } else {
            $errors[] = "Database error: could not prepare statement.";
        }
    }
} else {
    $errors[] = "Invalid request method. Please submit the admission form.";
}
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admission Status | GCET Jammu</title>
    <link rel="stylesheet" href="collegewebsite.css">
</head>

<body>

    <header class="site-header">
        <div class="logo-section">
            <img src="https://imgs.search.brave.com/ff5zukB70PFKq2ZLllm5NkbCuciYUW7cAJPf2-rPd1M/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tYW5h/Z2UuY29sbG5vZC5j/b20vVXBsb2FkL0Nv/bnRlbnQvd2ViX2lt/Z18wXzRfNF8yMDI2/XzEwXzQ4XzYuSlBH" alt="College Logo">
            <div>
                <h1>Government College of Engineering and Technology, Jammu</h1>
                <h3>(Autonomous College)</h3>
            </div>
        </div>

        <div class="header-actions">
            <button type="button" id="themeButton" class="theme-toggle-btn">Dark Mode</button>
            <a href="loginform.html" class="header-login">Login</a>
        </div>
    </header>

    <div class="nav-wrapper">
        <button type="button" id="menuToggle" class="menu-toggle">☰ Menu</button>
        <nav id="mainNav">
            <a href="home.html">Home</a>
            <a href="about.html">About</a>
            <a href="faculty.html">Faculty</a>
            <a href="students.html">Students</a>
            <a href="admission.html" class="active">Admission</a>
            <a href="gallery.html">Photo Gallery</a>
        </nav>
    </div>

    <main>
        <h2>Admission Form Processing</h2>
        <div class="under-line"></div>

        <?php if (!empty($errors)): ?>
            <div class="form-status error" style="display: block; text-align: left;">
                <strong>Please fix the following errors:</strong>
                <ul style="margin-left: 20px; margin-top: 8px;">
                    <?php foreach ($errors as $err): ?>
                        <li><?php echo $err; ?></li>
                    <?php endforeach; ?>
                </ul>
            </div>
            <p style="margin-top: 15px;">
                <a href="admission.html" class="action-btn" style="text-decoration: none; display: inline-block;">Back to Admission Form</a>
            </p>
        <?php elseif ($success): ?>
            <div class="form-status success" style="display: block;">
                Admission application submitted and saved successfully!
            </div>

            <section class="dashboard-card" style="margin-top: 20px;">
                <h3>Submitted Student Details</h3>
                <p><strong>Student Name:</strong> <?php echo htmlspecialchars($student_name, ENT_QUOTES, "UTF-8"); ?></p>
                <p><strong>Roll Number:</strong> <?php echo htmlspecialchars($roll_number, ENT_QUOTES, "UTF-8"); ?></p>
                <p><strong>Email Address:</strong> <?php echo htmlspecialchars($email, ENT_QUOTES, "UTF-8"); ?></p>
                <p><strong>Mobile Number:</strong> <?php echo htmlspecialchars($mobile, ENT_QUOTES, "UTF-8"); ?></p>
                <p><strong>Gender:</strong> <?php echo htmlspecialchars($gender, ENT_QUOTES, "UTF-8"); ?></p>
                <p><strong>Course:</strong> <?php echo htmlspecialchars($course, ENT_QUOTES, "UTF-8"); ?></p>
            </section>

            <div style="margin-top: 20px; display: flex; gap: 12px; flex-wrap: wrap;">
                <a href="admission.html" class="action-btn" style="text-decoration: none;">Submit Another Form</a>
                <a href="admin_admissions.php" class="header-login" style="text-decoration: none;">Manage Admissions (Admin)</a>
            </div>
        <?php endif; ?>
    </main>

    <footer>
        <p>&copy; 2026 GCET Jammu. All Rights Reserved.</p>
    </footer>

    <script src="script.js"></script>
</body>

</html>
