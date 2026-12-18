<?php
require_once "db.php";

function sanitizeInput($data) {
    return trim($data);
}

$statusMsg = "";
$statusType = "";

// DELETE operation
if (isset($_GET["delete"])) {
    $deleteId = intval($_GET["delete"]);
    if ($deleteId > 0) {
        $stmt = $conn->prepare("DELETE FROM admissions WHERE id = ?");
        $stmt->bind_param("i", $deleteId);
        if ($stmt->execute()) {
            $statusMsg = "Admission record #" . $deleteId . " deleted successfully.";
            $statusType = "success";
        } else {
            $statusMsg = "Failed to delete record.";
            $statusType = "error";
        }
        $stmt->close();
    }
}

// UPDATE operation
if ($_SERVER["REQUEST_METHOD"] === "POST" && isset($_POST["update_admission"])) {
    $editId       = intval($_POST["id"] ?? 0);
    $student_name = sanitizeInput($_POST["student_name"] ?? "");
    $roll_number  = sanitizeInput($_POST["roll_number"] ?? "");
    $email        = sanitizeInput($_POST["email"] ?? "");
    $mobile       = sanitizeInput($_POST["mobile"] ?? "");
    $course       = sanitizeInput($_POST["course"] ?? "");
    $gender       = sanitizeInput($_POST["gender"] ?? "");

    if (
        $editId > 0 &&
        strlen($student_name) >= 3 &&
        $roll_number !== "" &&
        filter_var($email, FILTER_VALIDATE_EMAIL) &&
        preg_match("/^[0-9]{10}$/", $mobile) &&
        $course !== "" &&
        $gender !== ""
    ) {
        $stmt = $conn->prepare(
            "UPDATE admissions SET student_name = ?, roll_number = ?, email = ?, mobile = ?, course = ?, gender = ? WHERE id = ?"
        );
        $stmt->bind_param("ssssssi", $student_name, $roll_number, $email, $mobile, $course, $gender, $editId);
        if ($stmt->execute()) {
            $statusMsg = "Admission record #" . $editId . " updated successfully.";
            $statusType = "success";
        } else {
            $statusMsg = "Failed to update admission record.";
            $statusType = "error";
        }
        $stmt->close();
    } else {
        $statusMsg = "Please provide valid details for all fields when updating.";
        $statusType = "error";
    }
}

// Fetch record to edit if ?edit=id is set
$editRecord = null;
if (isset($_GET["edit"])) {
    $editId = intval($_GET["edit"]);
    if ($editId > 0) {
        $stmt = $conn->prepare("SELECT id, student_name, roll_number, email, mobile, course, gender FROM admissions WHERE id = ?");
        $stmt->bind_param("i", $editId);
        $stmt->execute();
        $result = $stmt->get_result();
        $editRecord = $result->fetch_assoc();
        $stmt->close();
    }
}

// READ operation: Fetch all admission records
$admissions = [];
$stmt = $conn->prepare("SELECT id, student_name, roll_number, email, mobile, course, gender FROM admissions ORDER BY id DESC");
$stmt->execute();
$res = $stmt->get_result();
$stmt->close();
if ($res) {
    while ($row = $res->fetch_assoc()) {
        $admissions[] = $row;
    }
}
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Admissions Management | GCET Jammu</title>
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
            <a href="admission.html">Admission</a>
            <a href="gallery.html">Photo Gallery</a>
        </nav>
    </div>

    <main>
        <div class="card-header-row">
            <div>
                <h2>Admin Admission Management</h2>
                <div class="under-line"></div>
            </div>
            <a href="admission.html" class="action-btn" style="text-decoration: none;">+ New Admission</a>
        </div>

        <?php if ($statusMsg !== ""): ?>
            <div class="form-status <?php echo $statusType; ?>" style="display: block; margin-bottom: 20px;">
                <?php echo $statusMsg; ?>
            </div>
        <?php endif; ?>

        <?php if ($editRecord): ?>
            <section class="dashboard-card" style="margin-bottom: 25px;">
                <h3>Edit Admission Record #<?php echo intval($editRecord["id"]); ?></h3>
                <form method="POST" action="admin_admissions.php" class="inline-edit-form" style="margin-top: 12px;">
                    <input type="hidden" name="id" value="<?php echo intval($editRecord["id"]); ?>">
                    <input type="hidden" name="update_admission" value="1">

                    <div class="form-group">
                        <label for="editStudentName">Student Name:</label>
                        <input type="text" id="editStudentName" name="student_name" value="<?php echo htmlspecialchars($editRecord["student_name"]); ?>" required>
                    </div>

                    <div class="form-group">
                        <label for="editRollNumber">Roll Number:</label>
                        <input type="text" id="editRollNumber" name="roll_number" value="<?php echo htmlspecialchars($editRecord["roll_number"]); ?>" required>
                    </div>

                    <div class="form-group">
                        <label for="editEmail">Email Address:</label>
                        <input type="email" id="editEmail" name="email" value="<?php echo htmlspecialchars($editRecord["email"]); ?>" required>
                    </div>

                    <div class="form-group">
                        <label for="editMobile">Mobile Number:</label>
                        <input type="tel" id="editMobile" name="mobile" value="<?php echo htmlspecialchars($editRecord["mobile"]); ?>" required>
                    </div>

                    <div class="form-group">
                        <label for="editCourse">Course:</label>
                        <select id="editCourse" name="course" required>
                            <?php
                            $courses = ["B.Tech CSE", "B.Tech ECE", "B.Tech EE", "B.Tech ME", "B.Tech CE"];
                            foreach ($courses as $c) {
                                $selected = ($editRecord["course"] === $c) ? "selected" : "";
                                echo "<option value=\"" . htmlspecialchars($c) . "\" $selected>" . htmlspecialchars($c) . "</option>";
                            }
                            ?>
                        </select>
                    </div>

                    <div class="form-group">
                        <label for="editGender">Gender:</label>
                        <select id="editGender" name="gender" required>
                            <?php
                            foreach (["Male", "Female", "Other"] as $g) {
                                $selected = ($editRecord["gender"] === $g) ? "selected" : "";
                                echo "<option value=\"$g\" $selected>$g</option>";
                            }
                            ?>
                        </select>
                    </div>

                    <div class="form-buttons">
                        <button type="submit" class="btn-primary">Update Record</button>
                        <a href="admin_admissions.php" class="btn-secondary" style="text-align: center; text-decoration: none;">Cancel</a>
                    </div>
                </form>
            </section>
        <?php endif; ?>

        <div style="overflow-x: auto;">
            <table>
                <tr>
                    <th>ID</th>
                    <th>Student Name</th>
                    <th>Roll No.</th>
                    <th>Email</th>
                    <th>Mobile</th>
                    <th>Course</th>
                    <th>Gender</th>
                    <th>Actions</th>
                </tr>

                <?php if (count($admissions) === 0): ?>
                    <tr>
                        <td colspan="8" style="text-align: center;">No admission records found yet.</td>
                    </tr>
                <?php else: ?>
                    <?php foreach ($admissions as $row): ?>
                        <tr>
                            <td><?php echo intval($row["id"]); ?></td>
                            <td><?php echo htmlspecialchars($row["student_name"]); ?></td>
                            <td><?php echo htmlspecialchars($row["roll_number"]); ?></td>
                            <td><?php echo htmlspecialchars($row["email"]); ?></td>
                            <td><?php echo htmlspecialchars($row["mobile"]); ?></td>
                            <td><?php echo htmlspecialchars($row["course"]); ?></td>
                            <td><?php echo htmlspecialchars($row["gender"]); ?></td>
                            <td style="white-space: nowrap;">
                                <a href="admin_admissions.php?edit=<?php echo intval($row["id"]); ?>" class="action-btn" style="padding: 5px 10px; font-size: 13px; text-decoration: none;">Edit</a>
                                <a href="admin_admissions.php?delete=<?php echo intval($row["id"]); ?>"
                                   onclick="return confirm('Are you sure you want to delete this admission record?');"
                                   class="btn-secondary" style="padding: 5px 10px; font-size: 13px; text-decoration: none; background-color: #c62828;">Delete</a>
                            </td>
                        </tr>
                    <?php endforeach; ?>
                <?php endif; ?>
            </table>
        </div>
    </main>

    <footer>
        <p>&copy; 2026 GCET Jammu. All Rights Reserved.</p>
    </footer>

    <script src="script.js"></script>
</body>

</html>
