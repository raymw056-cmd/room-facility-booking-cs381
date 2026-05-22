<?php
$pageTitle = 'Rooms - Room Booking';
require_once 'config/db.php';

$isAdmin = isset($_SESSION['role']) && $_SESSION['role'] === 'admin';

$stmt = $pdo->query('SELECT * FROM rooms ORDER BY name ASC');
$rooms = $stmt->fetchAll();

include 'includes/header.php';
?>

<section class="page-header">
    <div>
        <p class="eyebrow">Facilities</p>
        <h1>Rooms and Facilities</h1>
    </div>
</section>

<?php if (count($rooms) > 0): ?>
    <div class="room-grid">
        <?php foreach ($rooms as $room): ?>
            <article class="room-card">
                <div class="room-card-body">
                    <div class="card-topline">
                        <?php if ($room['is_available']): ?>
                            <span class="status available">Available</span>
                        <?php else: ?>
                            <span class="status unavailable">Unavailable</span>
                        <?php endif; ?>
                        <span><?php echo (int) $room['capacity']; ?> seats</span>
                    </div>

                    <h2><?php echo e($room['name']); ?></h2>
                    <p class="muted"><?php echo e($room['location']); ?></p>
                    <p><?php echo e($room['description']); ?></p>
                </div>

                <div class="card-actions">
                    <a class="button small secondary" href="room.php?id=<?php echo (int) $room['id']; ?>">Details</a>
                    <?php if ($room['is_available'] && !$isAdmin): ?>
                        <a class="button small primary" href="book.php?room_id=<?php echo (int) $room['id']; ?>">Book</a>
                    <?php endif; ?>
                </div>
            </article>
        <?php endforeach; ?>
    </div>
<?php else: ?>
    <div class="empty-state">
        <p>No rooms have been added yet.</p>
    </div>
<?php endif; ?>

<?php include 'includes/footer.php'; ?>
