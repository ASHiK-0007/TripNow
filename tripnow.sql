-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 13, 2025 at 08:48 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `tripnow`
--

-- --------------------------------------------------------

--
-- Table structure for table `disputes`
--

CREATE TABLE `disputes` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `dispute_number` varchar(255) NOT NULL,
  `ride_id` bigint(20) UNSIGNED NOT NULL,
  `reported_by` bigint(20) UNSIGNED NOT NULL,
  `reported_against` bigint(20) UNSIGNED DEFAULT NULL,
  `dispute_type` varchar(255) DEFAULT NULL,
  `subject` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `evidence` varchar(255) DEFAULT NULL,
  `status` enum('open','in_review','resolved') NOT NULL DEFAULT 'open',
  `priority` enum('low','medium','high') NOT NULL DEFAULT 'medium',
  `resolution` text DEFAULT NULL,
  `refund_amount` decimal(10,2) NOT NULL DEFAULT 0.00,
  `resolved_by` bigint(20) UNSIGNED DEFAULT NULL,
  `resolved_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `drivers`
--

CREATE TABLE `drivers` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `license_number` varchar(255) NOT NULL,
  `license_expiry` date NOT NULL,
  `vehicle_type` varchar(255) NOT NULL,
  `vehicle_model` varchar(255) NOT NULL,
  `vehicle_number` varchar(255) NOT NULL,
  `vehicle_color` varchar(255) DEFAULT NULL,
  `vehicle_year` year(4) DEFAULT NULL,
  `nid_number` varchar(255) NOT NULL,
  `nid_copy_path` varchar(255) DEFAULT NULL,
  `license_copy_path` varchar(255) NOT NULL,
  `vehicle_documents` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`vehicle_documents`)),
  `address` text DEFAULT NULL,
  `city` varchar(255) DEFAULT NULL,
  `state` varchar(255) DEFAULT NULL,
  `postal_code` varchar(255) DEFAULT NULL,
  `status` enum('pending','approved','rejected','online','offline') NOT NULL DEFAULT 'pending',
  `rejection_reason` text DEFAULT NULL,
  `is_blocked` tinyint(1) NOT NULL DEFAULT 0,
  `block_reason` text DEFAULT NULL,
  `block_type` enum('temporary','permanent') DEFAULT NULL,
  `blocked_at` timestamp NULL DEFAULT NULL,
  `blocked_by` bigint(20) UNSIGNED DEFAULT NULL,
  `block_until` timestamp NULL DEFAULT NULL,
  `rating` decimal(3,2) NOT NULL DEFAULT 0.00,
  `total_rides` int(11) NOT NULL DEFAULT 0,
  `completed_rides` int(11) NOT NULL DEFAULT 0,
  `cancelled_rides` int(11) NOT NULL DEFAULT 0,
  `total_earnings` decimal(10,2) NOT NULL DEFAULT 0.00,
  `wallet_balance` decimal(10,2) NOT NULL DEFAULT 0.00,
  `pending_earnings` decimal(10,2) NOT NULL DEFAULT 0.00,
  `latitude` decimal(10,8) DEFAULT NULL,
  `longitude` decimal(11,8) DEFAULT NULL,
  `is_available` tinyint(1) NOT NULL DEFAULT 0,
  `last_location_update` timestamp NULL DEFAULT NULL,
  `last_ride_at` timestamp NULL DEFAULT NULL,
  `last_online_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `approved_by` bigint(20) UNSIGNED DEFAULT NULL,
  `approved_at` timestamp NULL DEFAULT NULL,
  `rejected_at` timestamp NULL DEFAULT NULL,
  `rejected_by` bigint(20) UNSIGNED DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `drivers`
--

INSERT INTO `drivers` (`id`, `user_id`, `license_number`, `license_expiry`, `vehicle_type`, `vehicle_model`, `vehicle_number`, `vehicle_color`, `vehicle_year`, `nid_number`, `nid_copy_path`, `license_copy_path`, `vehicle_documents`, `address`, `city`, `state`, `postal_code`, `status`, `rejection_reason`, `is_blocked`, `block_reason`, `block_type`, `blocked_at`, `blocked_by`, `block_until`, `rating`, `total_rides`, `completed_rides`, `cancelled_rides`, `total_earnings`, `wallet_balance`, `pending_earnings`, `latitude`, `longitude`, `is_available`, `last_location_update`, `last_ride_at`, `last_online_at`, `created_at`, `updated_at`, `approved_by`, `approved_at`, `rejected_at`, `rejected_by`) VALUES
(14, 3, 'DL00000002', '2030-10-17', 'bike', 'Toyota Corolla', 'DH-57-4824', 'Green', '2021', 'NID0000000002', 'drivers/nid/sample_nid_2.jpg', 'drivers/license/sample_license_2.jpg', '[\"drivers\\/vehicle\\/sample_doc_2.jpg\"]', NULL, NULL, NULL, NULL, 'approved', NULL, 0, NULL, NULL, NULL, NULL, NULL, 4.10, 167, 0, 0, 31561.00, 4105.00, 0.00, 23.84430000, 90.31950000, 0, '2025-10-17 13:05:17', NULL, NULL, '2025-10-17 13:44:17', '2025-10-17 13:44:17', NULL, NULL, NULL, NULL),
(16, 9, 'DL-1230456782', '2025-10-31', 'bike', 'Honda CR-V', 'DHA-23-4566', 'Black', '2017', '43748899939', 'drivers/nid/hFYT9UBwrYjkMLONuQ7TUA1MzJkfUS9FnLzoNRuq.png', 'drivers/license/YcH3T3NbkpVHhiZDDzgqj2X9RYivxJko07oU4KYs.png', '[\"drivers\\/vehicle\\/g48shHXTNO63EIu72cCcMIWBNT5yJqKrPTED2dnR.png\"]', '1375/4,Shahi Moshjid Road, South Dania, Dhaka-1236', 'Dhaka', 'Dhaka', NULL, 'offline', NULL, 0, NULL, NULL, NULL, NULL, NULL, 0.00, 0, 2, 0, 280.96, 280.96, 0.00, NULL, NULL, 0, NULL, NULL, '2025-10-17 15:55:13', '2025-10-17 14:56:38', '2025-10-17 16:03:32', 1, '2025-10-17 14:59:29', NULL, NULL),
(17, 10, 'DL-1320180034590', '2028-10-30', 'premium', 'Honda Accord', 'CTG-45-9876', 'Black', '2020', '2056897412365', 'drivers/nid/77ZK2wXtmVA8UdoiUAuPpqtxZsNhda8S37InO8YZ.pdf', 'drivers/license/xj53PmtW68awNIGES9h52BNWcXqxZcbh8dNt7EhL.pdf', '[\"drivers\\/vehicle\\/r7WEEEaJlqcuihGdGNueizXcrYIx5yQ8ZBNYAF27.pdf\"]', '154, Motijeel', 'Dhaka', 'Dhaka', NULL, 'online', NULL, 0, NULL, NULL, NULL, NULL, NULL, 0.00, 0, 2, 0, 522.75, 522.75, 0.00, NULL, NULL, 1, NULL, NULL, '2025-10-17 21:55:25', '2025-10-17 21:54:45', '2025-10-17 23:52:52', 1, '2025-10-17 21:55:05', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `driver_documents`
--

CREATE TABLE `driver_documents` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `driver_id` bigint(20) UNSIGNED NOT NULL,
  `document_type` varchar(255) NOT NULL,
  `document_number` varchar(255) DEFAULT NULL,
  `document_path` varchar(255) NOT NULL,
  `expiry_date` date DEFAULT NULL,
  `verification_status` enum('pending','approved','rejected') NOT NULL DEFAULT 'pending',
  `rejection_reason` text DEFAULT NULL,
  `verified_at` timestamp NULL DEFAULT NULL,
  `verified_by` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `driver_payouts`
--

CREATE TABLE `driver_payouts` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `payout_number` varchar(255) NOT NULL,
  `driver_id` bigint(20) UNSIGNED NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `payment_method` varchar(255) DEFAULT NULL,
  `account_details` text DEFAULT NULL,
  `status` enum('pending','approved','rejected','processed') NOT NULL DEFAULT 'pending',
  `rejection_reason` text DEFAULT NULL,
  `approved_by` bigint(20) UNSIGNED DEFAULT NULL,
  `approved_at` timestamp NULL DEFAULT NULL,
  `processed_at` timestamp NULL DEFAULT NULL,
  `transaction_reference` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '2014_10_12_000000_create_users_table', 1),
(2, '2014_10_12_100000_create_password_resets_table', 1),
(3, '2019_08_19_000000_create_failed_jobs_table', 1),
(4, '2019_12_14_000001_create_personal_access_tokens_table', 1),
(5, '2025_10_06_044949_create_drivers_table', 1),
(6, '2025_10_06_045001_create_rides_table', 1),
(7, '2025_10_06_045011_create_payments_table', 1),
(8, '2025_10_06_045022_create_ratings_table', 1),
(9, '2025_10_07_062236_create_vehicles_table', 1),
(10, '2025_10_07_062515_create_driver_documents_table', 1),
(11, '2025_10_07_062532_create_disputes_table', 1),
(12, '2025_10_07_062544_create_driver_payouts_table', 1),
(13, '2025_10_07_223137_create_notifications_table', 1),
(14, '2025_10_07_223323_create_wallet_transactions_table', 1),
(15, '2025_10_08_045950_create_transactions_table', 1),
(16, '2025_10_10_210808_add_approved_fields_to_drivers_table', 1),
(17, '2025_10_14_122341_add_postal_code_to_drivers_table', 1),
(18, '2025_10_15_000000_add_rejection_fields_to_drivers_table', 2),
(19, '2025_10_15_203107_create_ride_reviews_table', 3),
(20, '2025_10_17_140655_create_ride_assignments_table', 4),
(21, '2025_10_17_143826_add_scheduled_at_to_rides_table', 5),
(22, '2025_10_17_144239_add_vehicle_type_to_rides_table', 6);

-- --------------------------------------------------------

--
-- Table structure for table `notifications`
--

CREATE TABLE `notifications` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `role` varchar(255) DEFAULT NULL,
  `type` varchar(255) NOT NULL,
  `title` varchar(255) NOT NULL,
  `message` text NOT NULL,
  `data` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`data`)),
  `is_read` tinyint(1) NOT NULL DEFAULT 0,
  `read_at` timestamp NULL DEFAULT NULL,
  `priority` varchar(255) NOT NULL DEFAULT 'normal',
  `action_url` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `notifications`
--

INSERT INTO `notifications` (`id`, `user_id`, `role`, `type`, `title`, `message`, `data`, `is_read`, `read_at`, `priority`, `action_url`, `created_at`, `updated_at`) VALUES
(3, 3, 'driver', 'driver_submission', 'Application Submitted', 'Your driver application has been submitted successfully! Our admin team will review within 24-48 hours.', NULL, 0, NULL, 'high', NULL, '2025-10-15 13:24:35', '2025-10-15 13:24:35'),
(4, 3, 'driver', 'approval', 'Application Approved! 🎉', 'Congratulations! Your driver application has been approved. You can now start accepting rides.', NULL, 0, NULL, 'high', NULL, '2025-10-15 14:29:35', '2025-10-15 14:29:35'),
(5, 1, 'admin', 'new_ride', 'New Ride Booking', 'New ride #TNS4HZAS6K booked by Rubaiyat Afreen. Please assign a driver.', NULL, 1, '2025-10-15 15:20:05', 'high', NULL, '2025-10-15 15:11:49', '2025-10-15 15:20:05'),
(8, 1, 'admin', 'new_ride', 'New Ride Booking', 'New ride #TNUHGGRFNC booked by Test User. 0 drivers notified.', NULL, 0, NULL, 'high', NULL, '2025-10-17 08:46:55', '2025-10-17 08:46:55'),
(9, 1, 'admin', 'new_ride', 'New Ride Booking', 'New ride #TN0QKEFQSG booked by Nila Afroj. 0 drivers notified.', NULL, 0, NULL, 'high', NULL, '2025-10-17 08:47:53', '2025-10-17 08:47:53'),
(10, 1, 'admin', 'new_ride', 'New Ride Booking', 'New ride #TNNLA1MUYS booked by Test User. 0 drivers notified.', NULL, 0, NULL, 'high', NULL, '2025-10-17 08:53:02', '2025-10-17 08:53:02'),
(11, 1, 'admin', 'new_ride', 'New Ride Booking', 'New ride #TNMF7WMILC booked by Test User. 0 drivers notified.', NULL, 0, NULL, 'high', NULL, '2025-10-17 11:25:11', '2025-10-17 11:25:11'),
(12, 1, 'admin', 'new_ride', 'New Ride Booking', 'New ride #TNTLDB8BGS booked by Test User. 0 drivers notified.', NULL, 0, NULL, 'high', NULL, '2025-10-17 13:22:53', '2025-10-17 13:22:53'),
(13, 1, 'admin', 'new_ride', 'New Ride Booking', 'New ride #TNO1ADD8DJ booked by Test User. 0 drivers notified.', NULL, 0, NULL, 'high', NULL, '2025-10-17 13:24:43', '2025-10-17 13:24:43'),
(14, 1, 'admin', 'new_ride', 'New Ride Booking', 'New ride #TNEYZGYFFS booked by Nila Afroj. 0 drivers notified.', NULL, 0, NULL, 'high', NULL, '2025-10-17 13:32:47', '2025-10-17 13:32:47'),
(15, 1, 'admin', 'new_ride', 'New Ride Booking', 'New ride #TNQVFSIVDJ booked by Test User. 0 drivers notified.', NULL, 0, NULL, 'high', NULL, '2025-10-17 13:43:19', '2025-10-17 13:43:19'),
(16, 1, 'admin', 'new_ride', 'New Ride Booking', 'New ride #TNCGHOWNXN booked by Test User. 0 drivers notified.', NULL, 0, NULL, 'high', NULL, '2025-10-17 13:44:29', '2025-10-17 13:44:29'),
(19, 1, 'admin', 'new_ride', 'New Ride Booking', 'New ride #TNNR0HUCYV booked by Test User. 2 drivers notified.', NULL, 0, NULL, 'high', NULL, '2025-10-17 13:47:40', '2025-10-17 13:47:40'),
(22, 1, 'admin', 'new_ride', 'New Ride Booking', 'New ride #TNVQDUKOSN booked by Test User. 2 drivers notified.', NULL, 0, NULL, 'high', NULL, '2025-10-17 13:48:36', '2025-10-17 13:48:36'),
(25, 1, 'admin', 'new_ride', 'New Ride Booking', 'New ride #TNEULQE1XV booked by Test User. 2 drivers notified.', NULL, 0, NULL, 'high', NULL, '2025-10-17 13:49:04', '2025-10-17 13:49:04'),
(26, 9, 'driver', 'driver_submission', 'Application Submitted', 'Your driver application has been submitted successfully! Our admin team will review within 24-48 hours.', NULL, 0, NULL, 'high', NULL, '2025-10-17 14:56:38', '2025-10-17 14:56:38'),
(27, 9, 'driver', 'approval', 'Application Approved! 🎉', 'Congratulations! Your driver application has been approved. You can now start accepting rides.', NULL, 0, NULL, 'high', NULL, '2025-10-17 14:59:29', '2025-10-17 14:59:29'),
(28, 3, 'driver', 'ride_assigned', 'New Ride Request', 'New bike ride #TNY56XND4R available! From Mirpur Road, Mohammadpur, Dhaka - 1207, Bangladesh to Shonir Akhra, Dhaka, Dhaka Division, Bangladesh. Accept now!', NULL, 0, NULL, 'high', NULL, '2025-10-17 15:00:18', '2025-10-17 15:00:18'),
(30, 3, 'driver', 'ride_assigned', 'New Ride Request', 'New bike ride #TNY56XND4R available! From Mirpur Road, Mohammadpur, Dhaka - 1207, Bangladesh to Shonir Akhra, Dhaka, Dhaka Division, Bangladesh. Accept now!', NULL, 0, NULL, 'high', NULL, '2025-10-17 15:00:18', '2025-10-17 15:00:18'),
(31, 1, 'admin', 'new_ride', 'New Ride Booking', 'New bike ride #TNY56XND4R booked by Nila Afroj. 3 drivers notified.', NULL, 0, NULL, 'high', NULL, '2025-10-17 15:00:18', '2025-10-17 15:00:18'),
(32, 9, 'driver', 'ride_assigned', 'New Ride Request', 'New bike ride #TNL8C2Q65Z available!', NULL, 0, NULL, 'high', NULL, '2025-10-17 15:12:36', '2025-10-17 15:12:36'),
(33, 1, 'admin', 'ride_rejected', 'Ride Rejected by Driver', 'Ride #TNAEX23YB4 was rejected by driver. Please reassign.', NULL, 0, NULL, 'high', NULL, '2025-10-17 15:28:20', '2025-10-17 15:28:20'),
(34, 1, 'admin', 'ride_rejected', 'Ride Rejected by Driver', 'Ride #TNL8C2Q65Z was rejected by driver. Please reassign.', NULL, 0, NULL, 'high', NULL, '2025-10-17 15:28:26', '2025-10-17 15:28:26'),
(35, 9, 'driver', 'ride_assigned', 'New Ride Request', 'New bike ride #TNC3YICSHW available! From Mirpur Road, Mohammadpur, Dhaka - 1207, Bangladesh to Shonir Akhra, Dhaka, Dhaka Division, Bangladesh. Accept now!', NULL, 0, NULL, 'high', NULL, '2025-10-17 15:32:52', '2025-10-17 15:32:52'),
(36, 1, 'admin', 'new_ride', 'New Ride Booking', 'New bike ride #TNC3YICSHW booked by Nila Afroj. 1 drivers notified.', NULL, 0, NULL, 'high', NULL, '2025-10-17 15:32:52', '2025-10-17 15:32:52'),
(42, 9, 'driver', 'ride_assigned', 'New Ride Request', 'New bike ride #TNOGHNBNWY available! From Mirpur Road, Mohammadpur, Dhaka - 1207, Bangladesh to Hatirjheel - Gulshan Tejgaon Link Road, Niketan, Dhaka - 1029, Bangladesh. Accept now!', NULL, 0, NULL, 'high', NULL, '2025-10-17 15:55:35', '2025-10-17 15:55:35'),
(43, 1, 'admin', 'new_ride', 'New Ride Booking', 'New bike ride #TNOGHNBNWY booked by Nila Afroj. 1 drivers notified.', NULL, 0, NULL, 'high', NULL, '2025-10-17 15:55:35', '2025-10-17 15:55:35'),
(48, 1, 'admin', 'ride_completed', 'Ride Completed', 'Ride #TNOGHNBNWY completed. Driver earnings: ৳77.472. Payment received.', NULL, 0, NULL, 'normal', NULL, '2025-10-17 15:57:29', '2025-10-17 15:57:29'),
(49, 9, 'driver', 'ride_assigned', 'New Ride Request', 'New bike ride #TNRLAXLB3W available! From Uttara, Dhaka, Dhaka Division, Bangladesh to Shonir Akhra - Mridhabari Road, Shonir Akhra, Dhaka - 1236, Bangladesh. Accept now!', NULL, 0, NULL, 'high', NULL, '2025-10-17 16:00:59', '2025-10-17 16:00:59'),
(50, 1, 'admin', 'new_ride', 'New Ride Booking', 'New bike ride #TNRLAXLB3W booked by Nila Afroj. 1 drivers notified.', NULL, 0, NULL, 'high', NULL, '2025-10-17 16:00:59', '2025-10-17 16:00:59'),
(55, 1, 'admin', 'ride_completed', 'Ride Completed', 'Ride #TNRLAXLB3W completed. Driver earnings: ৳203.488. Payment received.', NULL, 0, NULL, 'normal', NULL, '2025-10-17 16:02:18', '2025-10-17 16:02:18'),
(56, 10, 'driver', 'driver_submission', 'Application Submitted', 'Your driver application has been submitted successfully! Our admin team will review within 24-48 hours.', NULL, 0, NULL, 'high', NULL, '2025-10-17 21:54:45', '2025-10-17 21:54:45'),
(57, 10, 'driver', 'approval', 'Application Approved! 🎉', 'Congratulations! Your driver application has been approved. You can now start accepting rides.', NULL, 0, NULL, 'high', NULL, '2025-10-17 21:55:05', '2025-10-17 21:55:05'),
(58, 10, 'driver', 'ride_assigned', 'New Ride Request', 'New premium ride #TNAFMRQVXB available! From Banani, Dhaka, Dhaka Division, Bangladesh to Mirpur 10, Dhaka Metropolitan, Dhaka Division, Bangladesh. Accept now!', NULL, 0, NULL, 'high', NULL, '2025-10-17 21:58:12', '2025-10-17 21:58:12'),
(59, 1, 'admin', 'new_ride', 'New Ride Booking', 'New premium ride #TNAFMRQVXB booked by Zafor Ahmed. 1 drivers notified.', NULL, 0, NULL, 'high', NULL, '2025-10-17 21:58:12', '2025-10-17 21:58:12'),
(60, 5, 'rider', 'ride_accepted', 'Driver Accepted', 'Your ride #TNAFMRQVXB has been accepted. Driver is on the way.', NULL, 0, NULL, 'high', NULL, '2025-10-17 21:58:31', '2025-10-17 21:58:31'),
(61, 5, 'rider', 'driver_arrived', 'Driver Arrived', 'Your driver has arrived at the pickup location for ride #TNAFMRQVXB.', NULL, 0, NULL, 'high', NULL, '2025-10-17 21:58:48', '2025-10-17 21:58:48'),
(62, 5, 'rider', 'ride_started', 'Ride Started', 'Your ride #TNAFMRQVXB has started. Safe journey!', NULL, 0, NULL, 'normal', NULL, '2025-10-17 21:59:00', '2025-10-17 21:59:00'),
(63, 5, 'rider', 'ride_completed', 'Ride Completed', 'Your ride #TNAFMRQVXB has been completed. Total fare: ৳349.04. Thank you for riding with us!', NULL, 0, NULL, 'high', NULL, '2025-10-17 21:59:22', '2025-10-17 21:59:22'),
(64, 1, 'admin', 'ride_completed', 'Ride Completed', 'Ride #TNAFMRQVXB completed. Driver earnings: ৳279.232. Payment received.', NULL, 0, NULL, 'normal', NULL, '2025-10-17 21:59:22', '2025-10-17 21:59:22'),
(65, 10, 'driver', 'ride_assigned', 'New Ride Request', 'New premium ride #TNKJBYCYBR available! From Mohammadpur, Dhaka Metropolitan, Dhaka Division, Bangladesh to Motijheel, Dhaka, Dhaka Division, Bangladesh. Accept now!', NULL, 0, NULL, 'high', NULL, '2025-10-17 23:39:56', '2025-10-17 23:39:56'),
(66, 1, 'admin', 'new_ride', 'New Ride Booking', 'New premium ride #TNKJBYCYBR booked by Zafor Ahmed. 1 drivers notified.', NULL, 0, NULL, 'high', NULL, '2025-10-17 23:39:57', '2025-10-17 23:39:57'),
(67, 5, 'rider', 'ride_accepted', 'Driver Accepted', 'Your ride #TNKJBYCYBR has been accepted. Driver is on the way.', NULL, 0, NULL, 'high', NULL, '2025-10-17 23:40:52', '2025-10-17 23:40:52'),
(68, 5, 'rider', 'driver_arrived', 'Driver Arrived', 'Your driver has arrived at the pickup location for ride #TNKJBYCYBR.', NULL, 0, NULL, 'high', NULL, '2025-10-17 23:52:17', '2025-10-17 23:52:17'),
(69, 5, 'rider', 'ride_started', 'Ride Started', 'Your ride #TNKJBYCYBR has started. Safe journey!', NULL, 0, NULL, 'normal', NULL, '2025-10-17 23:52:30', '2025-10-17 23:52:30'),
(70, 5, 'rider', 'ride_completed', 'Ride Completed', 'Your ride #TNKJBYCYBR has been completed. Total fare: ৳304.4. Thank you for riding with us!', NULL, 0, NULL, 'high', NULL, '2025-10-17 23:52:52', '2025-10-17 23:52:52'),
(71, 1, 'admin', 'ride_completed', 'Ride Completed', 'Ride #TNKJBYCYBR completed. Driver earnings: ৳243.52. Payment received.', NULL, 0, NULL, 'normal', NULL, '2025-10-17 23:52:52', '2025-10-17 23:52:52');

-- --------------------------------------------------------

--
-- Table structure for table `password_resets`
--

CREATE TABLE `password_resets` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `payments`
--

CREATE TABLE `payments` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `transaction_id` varchar(255) NOT NULL,
  `ride_id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `payment_type` varchar(255) DEFAULT NULL,
  `amount` decimal(10,2) NOT NULL,
  `payment_method` varchar(255) DEFAULT NULL,
  `status` enum('pending','success','failed') NOT NULL DEFAULT 'pending',
  `gateway` varchar(255) DEFAULT NULL,
  `gateway_transaction_id` varchar(255) DEFAULT NULL,
  `gateway_response` text DEFAULT NULL,
  `description` text DEFAULT NULL,
  `processed_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `personal_access_tokens`
--

INSERT INTO `personal_access_tokens` (`id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES
(1, 'App\\Models\\User', 2, 'auth_token', '2a2402456923f2c2daa2444cf556e7a4ab09e447061144930130a64ba0034554', '[\"*\"]', '2025-10-15 13:02:36', NULL, '2025-10-14 13:25:03', '2025-10-15 13:02:36'),
(2, 'App\\Models\\User', 1, 'auth_token', '8a0d2a841ea69d188996e0c047f62320fd69325b1216c4cda2561f68afe5d575', '[\"*\"]', '2025-10-14 15:42:15', NULL, '2025-10-14 13:28:44', '2025-10-14 15:42:15'),
(3, 'App\\Models\\User', 1, 'auth_token', 'e6c6c078ce438ef1081962edb5f7b7bf4fa2abd471336cc6dc30543116435f88', '[\"*\"]', '2025-10-15 15:20:05', NULL, '2025-10-15 13:01:33', '2025-10-15 15:20:05'),
(4, 'App\\Models\\User', 3, 'auth_token', 'cc94693086fe319678e6360091a06a9c23c21fe5850beaddefa018666dcc4a7a', '[\"*\"]', '2025-10-15 14:03:17', NULL, '2025-10-15 13:09:21', '2025-10-15 14:03:17'),
(5, 'App\\Models\\User', 4, 'auth_token', '4ccf7426f0be6961f73ceceefebbbd6e289166a8cd802da07608a26efc54a81c', '[\"*\"]', '2025-10-15 14:26:24', NULL, '2025-10-15 14:25:59', '2025-10-15 14:26:24'),
(6, 'App\\Models\\User', 5, 'auth_token', '274c9b5b2fc43731d26666fa4c28d52c9e0f13eb09ff776c20787206cca5bc91', '[\"*\"]', '2025-10-15 14:27:29', NULL, '2025-10-15 14:27:26', '2025-10-15 14:27:29'),
(7, 'App\\Models\\User', 6, 'auth_token', '09447e76d165b99cc5e08329b7339e6234cc3cb841f96f54bb4ce6d943d8792c', '[\"*\"]', '2025-10-15 15:26:00', NULL, '2025-10-15 14:29:06', '2025-10-15 15:26:00'),
(8, 'App\\Models\\User', 2, 'auth_token', '6d06a83930bcdb4927e41b57989423f5ad1e4bb9e26998a09a8bbff52cff6670', '[\"*\"]', '2025-10-15 15:26:33', NULL, '2025-10-15 15:23:28', '2025-10-15 15:26:33'),
(9, 'App\\Models\\User', 4, 'auth_token', 'edd6e5f15a3ed38aceb9160a8da6fd45ae0a57e5888fa102316f70f390e3dbdb', '[\"*\"]', '2025-10-16 16:11:43', NULL, '2025-10-16 15:27:55', '2025-10-16 16:11:43'),
(10, 'App\\Models\\User', 1, 'auth_token', '6900737838600d2cfcf261bff022d17af7ebedd28384da760a7803a3baa7e7a7', '[\"*\"]', '2025-10-16 16:11:52', NULL, '2025-10-16 16:09:07', '2025-10-16 16:11:52'),
(11, 'App\\Models\\User', 1, 'auth_token', '449996c59283643849e2b0b262548cbbba26a641c93d64b5e262ca08e1192836', '[\"*\"]', '2025-10-17 15:54:58', NULL, '2025-10-17 04:28:19', '2025-10-17 15:54:58'),
(12, 'App\\Models\\User', 7, 'auth_token', '7a674088974d496bb16190b4aff7d626c117f2ff8eac411d9004ad3f9fd90a18', '[\"*\"]', '2025-10-17 04:46:47', NULL, '2025-10-17 04:37:04', '2025-10-17 04:46:47'),
(13, 'App\\Models\\User', 7, 'auth_token', 'ea164a71fa6a352a33bde51e1a306b5e4a7c2ee4be96363a9eddb19208b539fc', '[\"*\"]', '2025-10-17 05:20:09', NULL, '2025-10-17 05:19:33', '2025-10-17 05:20:09'),
(14, 'App\\Models\\User', 7, 'auth_token', '51babebfe80e03f73e84a961623c0056f4ad1df882099b06abc436cae9a29555', '[\"*\"]', '2025-10-17 07:45:26', NULL, '2025-10-17 05:20:43', '2025-10-17 07:45:26'),
(15, 'App\\Models\\User', 4, 'auth_token', 'bef25fa50715beb16f989550625e610e0315e1cb789ee83e62dc4e92a8cd2fb8', '[\"*\"]', '2025-10-17 08:48:05', NULL, '2025-10-17 05:31:48', '2025-10-17 08:48:05'),
(16, 'App\\Models\\User', 4, 'auth_token', '2e4e51759f537e4e5dc60fad8a4b0b0b15195df8dd91e0d5a3e27e7260455642', '[\"*\"]', '2025-10-17 14:54:36', NULL, '2025-10-17 10:56:46', '2025-10-17 14:54:36'),
(17, 'App\\Models\\User', 4, 'auth_token', '9f75f0d97b559512067c141b8ce3d9d1de21a4835a2aac941de6e4f65f7a0b3e', '[\"*\"]', '2025-10-17 15:59:56', NULL, '2025-10-17 12:09:18', '2025-10-17 15:59:56'),
(18, 'App\\Models\\User', 9, 'auth_token', '299d8e5b1bf289c2aab1b191ad5a9f5f4fc8ce8d8c084e17ccc25f97d3309b6b', '[\"*\"]', '2025-10-17 16:03:33', NULL, '2025-10-17 14:55:32', '2025-10-17 16:03:33'),
(19, 'App\\Models\\User', 4, 'auth_token', '99398de63ed97e6431ad48fd4ff789bd8fe2fded6b47ec9f68b76a081a8c9e66', '[\"*\"]', '2025-10-17 16:03:04', NULL, '2025-10-17 16:00:14', '2025-10-17 16:03:04'),
(20, 'App\\Models\\User', 4, 'auth_token', '061050fc1fe3ac723983de757e53d2ff258e60dc52530a7b5fade701ecdbe7fa', '[\"*\"]', '2025-10-17 16:15:51', NULL, '2025-10-17 16:04:09', '2025-10-17 16:15:51'),
(21, 'App\\Models\\User', 4, 'auth_token', '130921ab5bbf9b7755d70850f1d2227da460834af58202a21d3be2eb81a5ab27', '[\"*\"]', '2025-10-17 16:15:55', NULL, '2025-10-17 16:06:07', '2025-10-17 16:15:55'),
(22, 'App\\Models\\User', 1, 'auth_token', '908f0da0f4cbc4719da5e76153789879c7b0c1429899aa2968ecb4bc968339ec', '[\"*\"]', '2025-10-17 23:55:06', NULL, '2025-10-17 21:26:10', '2025-10-17 23:55:06'),
(23, 'App\\Models\\User', 5, 'auth_token', 'b4fed944ebe492b1924907595e2cac45926be8d30b33b89aa3fa407134667fe6', '[\"*\"]', '2025-10-17 21:31:07', NULL, '2025-10-17 21:28:48', '2025-10-17 21:31:07'),
(24, 'App\\Models\\User', 5, 'auth_token', '96e198cfa4286eca0fc6797173c0ba3624e6de5d7f35cbb2a01e07d67c043ff7', '[\"*\"]', '2025-10-17 23:52:55', NULL, '2025-10-17 21:31:38', '2025-10-17 23:52:55'),
(25, 'App\\Models\\User', 10, 'auth_token', '6ab818bea4e4334afb32f34dd637a509d2c2e4d8448e80ee437587cbcc8cd0db', '[\"*\"]', '2025-10-18 00:13:21', NULL, '2025-10-17 21:35:00', '2025-10-18 00:13:21'),
(26, 'App\\Models\\User', 2, 'auth_token', '8d8c504f85de628f33de5b8f0326d58d1a24d6c815f63765ef8d180c93056b12', '[\"*\"]', '2025-10-18 00:19:26', NULL, '2025-10-17 22:17:37', '2025-10-18 00:19:26');

-- --------------------------------------------------------

--
-- Table structure for table `ratings`
--

CREATE TABLE `ratings` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `ride_id` bigint(20) UNSIGNED NOT NULL,
  `rider_id` bigint(20) UNSIGNED NOT NULL,
  `driver_id` bigint(20) UNSIGNED NOT NULL,
  `rated_by` enum('rider','driver') NOT NULL,
  `rating` decimal(2,1) NOT NULL,
  `review` text DEFAULT NULL,
  `feedback_tags` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`feedback_tags`)),
  `is_flagged` tinyint(1) NOT NULL DEFAULT 0,
  `flag_reason` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `ratings`
--

INSERT INTO `ratings` (`id`, `ride_id`, `rider_id`, `driver_id`, `rated_by`, `rating`, `review`, `feedback_tags`, `is_flagged`, `flag_reason`, `created_at`, `updated_at`) VALUES
(7, 23, 5, 3, 'rider', 4.0, 'Driver was on time', NULL, 0, NULL, '2025-09-19 13:19:41', '2025-10-17 13:19:54'),
(19, 43, 8, 3, 'rider', 4.0, 'Good experience overall', NULL, 0, NULL, '2025-09-30 13:19:41', '2025-10-17 13:19:54'),
(20, 43, 8, 3, 'driver', 4.0, 'Good passenger', NULL, 0, NULL, '2025-09-30 13:19:41', '2025-10-17 13:19:54');

-- --------------------------------------------------------

--
-- Table structure for table `rides`
--

CREATE TABLE `rides` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `ride_number` varchar(255) NOT NULL,
  `rider_id` bigint(20) UNSIGNED NOT NULL,
  `driver_id` bigint(20) UNSIGNED DEFAULT NULL,
  `pickup_location` varchar(255) NOT NULL,
  `pickup_latitude` decimal(10,8) DEFAULT NULL,
  `pickup_longitude` decimal(11,8) DEFAULT NULL,
  `drop_location` varchar(255) NOT NULL,
  `drop_latitude` decimal(10,8) DEFAULT NULL,
  `drop_longitude` decimal(11,8) DEFAULT NULL,
  `scheduled_at` timestamp NULL DEFAULT NULL,
  `vehicle_type` enum('standard','premium','suv','van','bike') NOT NULL DEFAULT 'standard',
  `ride_type` varchar(255) DEFAULT NULL,
  `status` enum('pending','accepted','arrived','started','completed','cancelled') NOT NULL DEFAULT 'pending',
  `distance` decimal(8,2) DEFAULT NULL,
  `duration` decimal(8,2) DEFAULT NULL,
  `base_fare` decimal(10,2) NOT NULL DEFAULT 0.00,
  `distance_fare` decimal(10,2) NOT NULL DEFAULT 0.00,
  `time_fare` decimal(10,2) NOT NULL DEFAULT 0.00,
  `surge_multiplier` decimal(5,2) NOT NULL DEFAULT 1.00,
  `total_fare` decimal(10,2) NOT NULL DEFAULT 0.00,
  `commission` decimal(10,2) NOT NULL DEFAULT 0.00,
  `driver_earnings` decimal(10,2) NOT NULL DEFAULT 0.00,
  `payment_method` varchar(255) DEFAULT NULL,
  `payment_status` varchar(255) NOT NULL DEFAULT 'unpaid',
  `cancellation_reason` text DEFAULT NULL,
  `cancelled_by` varchar(255) DEFAULT NULL,
  `accepted_at` timestamp NULL DEFAULT NULL,
  `arrived_at` timestamp NULL DEFAULT NULL,
  `started_at` timestamp NULL DEFAULT NULL,
  `completed_at` timestamp NULL DEFAULT NULL,
  `cancelled_at` timestamp NULL DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `rides`
--

INSERT INTO `rides` (`id`, `ride_number`, `rider_id`, `driver_id`, `pickup_location`, `pickup_latitude`, `pickup_longitude`, `drop_location`, `drop_latitude`, `drop_longitude`, `scheduled_at`, `vehicle_type`, `ride_type`, `status`, `distance`, `duration`, `base_fare`, `distance_fare`, `time_fare`, `surge_multiplier`, `total_fare`, `commission`, `driver_earnings`, `payment_method`, `payment_status`, `cancellation_reason`, `cancelled_by`, `accepted_at`, `arrived_at`, `started_at`, `completed_at`, `cancelled_at`, `notes`, `created_at`, `updated_at`) VALUES
(2, 'TNX2UBDS2X', 1, NULL, 'Test Pickup', 23.81030000, 90.41250000, 'Test Dropoff', 23.82030000, 90.42250000, '2025-10-17 09:43:52', 'standard', NULL, 'cancelled', NULL, NULL, 0.00, 0.00, 0.00, 1.00, 0.00, 0.00, 0.00, NULL, 'unpaid', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', NULL, '2025-10-17 08:43:52', '2025-10-17 15:54:52'),
(3, 'TN7TMMLHTZ', 1, NULL, 'Test Pickup', 23.81030000, 90.41250000, 'Test Dropoff', 23.82030000, 90.42250000, '2025-10-17 09:46:55', 'standard', NULL, 'cancelled', NULL, NULL, 0.00, 0.00, 0.00, 1.00, 0.00, 0.00, 0.00, NULL, 'unpaid', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', NULL, '2025-10-17 08:46:55', '2025-10-17 15:54:52'),
(4, 'TNUHGGRFNC', 8, NULL, 'Test Pickup', 23.81030000, 90.41250000, 'Test Dropoff', 23.82030000, 90.42250000, '2025-10-17 09:46:55', 'standard', NULL, 'cancelled', NULL, NULL, 0.00, 0.00, 0.00, 1.00, 0.00, 0.00, 0.00, NULL, 'unpaid', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', 'Test booking', '2025-10-17 08:46:55', '2025-10-17 15:54:52'),
(6, 'TNYSV5ZI26', 1, NULL, 'Test Pickup', 23.81030000, 90.41250000, 'Test Dropoff', 23.82030000, 90.42250000, '2025-10-17 09:53:01', 'standard', NULL, 'cancelled', NULL, NULL, 0.00, 0.00, 0.00, 1.00, 0.00, 0.00, 0.00, NULL, 'unpaid', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', NULL, '2025-10-17 08:53:02', '2025-10-17 15:54:52'),
(7, 'TNNLA1MUYS', 8, NULL, 'Test Pickup', 23.81030000, 90.41250000, 'Test Dropoff', 23.82030000, 90.42250000, '2025-10-17 09:53:02', 'standard', NULL, 'cancelled', NULL, NULL, 0.00, 0.00, 0.00, 1.00, 0.00, 0.00, 0.00, NULL, 'unpaid', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', 'Test booking', '2025-10-17 08:53:02', '2025-10-17 15:54:52'),
(8, 'TNKMBYDCFY', 1, NULL, 'Test Pickup', 23.81030000, 90.41250000, 'Test Dropoff', 23.82030000, 90.42250000, '2025-10-17 12:25:10', 'standard', NULL, 'cancelled', NULL, NULL, 0.00, 0.00, 0.00, 1.00, 0.00, 0.00, 0.00, NULL, 'unpaid', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', NULL, '2025-10-17 11:25:10', '2025-10-17 15:54:52'),
(9, 'TNMF7WMILC', 8, NULL, 'Test Pickup', 23.81030000, 90.41250000, 'Test Dropoff', 23.82030000, 90.42250000, '2025-10-17 12:25:11', 'standard', NULL, 'cancelled', NULL, NULL, 0.00, 0.00, 0.00, 1.00, 0.00, 0.00, 0.00, NULL, 'unpaid', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', 'Test booking', '2025-10-17 11:25:11', '2025-10-17 15:54:52'),
(11, 'TNU60O5LHX', 8, NULL, 'Mohakhali', 23.78080000, 90.40280000, 'Farmgate', 23.75630000, 90.38890000, NULL, 'standard', 'auto', 'cancelled', 11.00, 16.00, 57.00, 442.00, 72.00, 1.00, 571.00, 114.20, 456.80, 'card', 'pending', 'Driver not available', 'rider', NULL, NULL, NULL, NULL, '2025-09-20 13:19:41', NULL, '2025-10-16 13:19:41', '2025-10-17 13:19:41'),
(12, 'TNM4OKCULD', 5, NULL, 'Banani', 23.79360000, 90.40660000, 'Dhanmondi', 23.74650000, 90.37630000, NULL, 'standard', 'auto', 'cancelled', 15.00, 30.00, 106.00, 132.00, 48.00, 1.00, 286.00, 57.20, 228.80, 'upi', 'pending', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', NULL, '2025-10-08 13:19:41', '2025-10-17 15:54:52'),
(17, 'TNZAB7UFTV', 8, NULL, 'Bashundhara', 23.82230000, 90.42540000, 'Mohakhali', 23.78080000, 90.40280000, NULL, 'standard', 'car', 'completed', 18.00, 45.00, 114.00, 166.00, 36.00, 1.00, 316.00, 63.20, 252.80, 'upi', 'paid', NULL, NULL, '2025-10-06 13:19:41', NULL, '2025-10-15 13:19:41', '2025-09-26 13:19:41', NULL, NULL, '2025-09-28 13:19:41', '2025-10-17 13:19:41'),
(19, 'TNE5EZGPHL', 8, NULL, 'Mirpur', 23.82230000, 90.36540000, 'Banani', 23.79360000, 90.40660000, NULL, 'standard', 'car', 'cancelled', 9.00, 48.00, 78.00, 441.00, 55.00, 1.00, 574.00, 114.80, 459.20, 'cash', 'pending', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', NULL, '2025-10-05 13:19:41', '2025-10-17 15:54:52'),
(21, 'TN7LZUGQ9P', 8, NULL, 'Mirpur', 23.82230000, 90.36540000, 'Gulshan', 23.78080000, 90.41540000, NULL, 'standard', 'auto', 'completed', 26.00, 68.00, 52.00, 364.00, 85.00, 1.00, 501.00, 100.20, 400.80, 'card', 'paid', NULL, NULL, '2025-09-26 13:19:41', NULL, '2025-10-13 13:19:41', '2025-10-08 13:19:41', NULL, NULL, '2025-10-03 13:19:41', '2025-10-17 13:19:41'),
(22, 'TN9YJQJXAA', 5, NULL, 'Mirpur', 23.82230000, 90.36540000, 'Uttara', 23.87590000, 90.37950000, NULL, 'standard', 'car', 'cancelled', 27.00, 54.00, 148.00, 247.00, 38.00, 1.00, 433.00, 86.60, 346.40, 'card', 'pending', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', NULL, '2025-10-10 13:19:41', '2025-10-17 15:54:52'),
(23, 'TNCTR3VDDE', 5, 3, 'Gulshan', 23.78080000, 90.41540000, 'Mirpur', 23.82230000, 90.36540000, NULL, 'standard', 'car', 'completed', 29.00, 75.00, 66.00, 229.00, 48.00, 1.00, 343.00, 68.60, 274.40, 'wallet', 'paid', NULL, NULL, '2025-09-24 13:19:41', NULL, '2025-10-01 13:19:41', '2025-09-19 13:19:41', NULL, NULL, '2025-10-08 13:19:41', '2025-10-17 13:19:41'),
(27, 'TNHNWUXUOX', 5, 3, 'Dhanmondi', 23.74650000, 90.37630000, 'Bashundhara', 23.82230000, 90.42540000, NULL, 'standard', 'car', 'cancelled', 23.00, 79.00, 114.00, 442.00, 27.00, 1.00, 583.00, 116.60, 466.40, 'upi', 'pending', 'Driver not available', 'rider', NULL, NULL, NULL, NULL, '2025-09-26 13:19:41', NULL, '2025-09-24 13:19:41', '2025-10-17 13:19:41'),
(28, 'TNNZMAXQ6B', 5, NULL, 'Dhanmondi', 23.74650000, 90.37630000, 'Uttara', 23.87590000, 90.37950000, NULL, 'standard', 'car', 'cancelled', 20.00, 63.00, 106.00, 240.00, 98.00, 1.00, 444.00, 88.80, 355.20, 'wallet', 'pending', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', NULL, '2025-09-27 13:19:41', '2025-10-17 15:54:52'),
(30, 'TNJZK7TJZX', 8, NULL, 'Farmgate', 23.75630000, 90.38890000, 'Gulshan', 23.78080000, 90.41540000, NULL, 'standard', 'auto', 'completed', 10.00, 15.00, 71.00, 167.00, 77.00, 1.00, 315.00, 63.00, 252.00, 'upi', 'paid', NULL, NULL, '2025-10-17 13:19:41', NULL, '2025-09-30 13:19:41', '2025-09-29 13:19:41', NULL, NULL, '2025-09-30 13:19:41', '2025-10-17 13:19:41'),
(31, 'TND4WDYLA9', 5, 3, 'Bashundhara', 23.82230000, 90.42540000, 'Gulshan', 23.78080000, 90.41540000, NULL, 'standard', 'bike', 'cancelled', 13.00, 60.00, 116.00, 254.00, 91.00, 1.00, 461.00, 92.20, 368.80, 'wallet', 'pending', 'Driver not available', 'rider', NULL, NULL, NULL, NULL, '2025-09-23 13:19:41', NULL, '2025-10-16 13:19:41', '2025-10-17 13:19:41'),
(32, 'TNRICJUKBG', 8, NULL, 'Uttara', 23.87590000, 90.37950000, 'Banani', 23.79360000, 90.40660000, NULL, 'standard', 'luxury', 'cancelled', 11.00, 70.00, 111.00, 416.00, 94.00, 1.00, 621.00, 124.20, 496.80, 'cash', 'pending', 'Driver not available', 'rider', NULL, NULL, NULL, NULL, '2025-10-02 13:19:41', NULL, '2025-10-02 13:19:41', '2025-10-17 13:19:41'),
(34, 'TNFTLOKMP3', 8, NULL, 'Farmgate', 23.75630000, 90.38890000, 'Farmgate', 23.75630000, 90.38890000, NULL, 'standard', 'luxury', 'cancelled', 12.00, 42.00, 57.00, 126.00, 94.00, 1.00, 277.00, 55.40, 221.60, 'upi', 'pending', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', NULL, '2025-10-01 13:19:41', '2025-10-17 15:54:52'),
(36, 'TNAYQDCGAV', 5, NULL, 'Banani', 23.79360000, 90.40660000, 'Banani', 23.79360000, 90.40660000, NULL, 'standard', 'car', 'cancelled', 29.00, 19.00, 112.00, 215.00, 45.00, 1.00, 372.00, 74.40, 297.60, 'wallet', 'pending', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', NULL, '2025-10-04 13:19:41', '2025-10-17 15:54:52'),
(37, 'TNNPAZ5BTP', 5, 3, 'Bashundhara', 23.82230000, 90.42540000, 'Mirpur', 23.82230000, 90.36540000, NULL, 'standard', 'bike', 'cancelled', 16.00, 83.00, 91.00, 376.00, 23.00, 1.00, 490.00, 98.00, 392.00, 'card', 'pending', 'Driver not available', 'rider', NULL, NULL, NULL, NULL, '2025-10-16 13:19:41', NULL, '2025-10-12 13:19:41', '2025-10-17 13:19:41'),
(38, 'TNMH8OYMRD', 5, NULL, 'Mirpur', 23.82230000, 90.36540000, 'Uttara', 23.87590000, 90.37950000, NULL, 'standard', 'luxury', 'cancelled', 23.00, 57.00, 147.00, 460.00, 50.00, 1.00, 657.00, 131.40, 525.60, 'cash', 'pending', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', NULL, '2025-09-21 13:19:41', '2025-10-17 15:54:52'),
(41, 'TNP7FIM8CA', 8, 3, 'Banani', 23.79360000, 90.40660000, 'Bashundhara', 23.82230000, 90.42540000, NULL, 'standard', 'luxury', 'cancelled', 11.00, 56.00, 56.00, 298.00, 100.00, 1.00, 454.00, 90.80, 363.20, 'cash', 'pending', 'Driver not available', 'rider', NULL, NULL, NULL, NULL, '2025-10-11 13:19:41', NULL, '2025-10-09 13:19:41', '2025-10-17 13:19:41'),
(43, 'TN8FHIMEWI', 8, 3, 'Gulshan', 23.78080000, 90.41540000, 'Uttara', 23.87590000, 90.37950000, NULL, 'standard', 'car', 'completed', 17.00, 75.00, 149.00, 456.00, 88.00, 1.00, 693.00, 138.60, 554.40, 'upi', 'paid', NULL, NULL, '2025-10-17 13:19:41', NULL, '2025-09-18 13:19:41', '2025-09-30 13:19:41', NULL, NULL, '2025-09-19 13:19:41', '2025-10-17 13:19:41'),
(44, 'TNU3Z8SUKH', 5, NULL, 'Uttara', 23.87590000, 90.37950000, 'Bashundhara', 23.82230000, 90.42540000, NULL, 'standard', 'bike', 'cancelled', 8.00, 52.00, 128.00, 472.00, 75.00, 1.00, 675.00, 135.00, 540.00, 'upi', 'pending', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', NULL, '2025-09-28 13:19:41', '2025-10-17 15:54:52'),
(45, 'TNUFYMLR1V', 5, NULL, 'Mohakhali', 23.78080000, 90.40280000, 'Bashundhara', 23.82230000, 90.42540000, NULL, 'standard', 'auto', 'cancelled', 8.00, 17.00, 51.00, 196.00, 55.00, 1.00, 302.00, 60.40, 241.60, 'upi', 'pending', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', NULL, '2025-10-08 13:19:41', '2025-10-17 15:54:52'),
(46, 'TNFCC2MPGA', 5, NULL, 'Mirpur', 23.82230000, 90.36540000, 'Gulshan', 23.78080000, 90.41540000, NULL, 'standard', 'car', 'cancelled', 28.00, 46.00, 115.00, 330.00, 40.00, 1.00, 485.00, 97.00, 388.00, 'cash', 'pending', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', NULL, '2025-09-17 13:19:41', '2025-10-17 15:54:52'),
(51, 'TNFJNVLTA7', 5, 3, 'Farmgate', 23.75630000, 90.38890000, 'Dhanmondi', 23.74650000, 90.37630000, NULL, 'standard', 'car', 'cancelled', 10.00, 74.00, 124.00, 298.00, 81.00, 1.00, 503.00, 100.60, 402.40, 'wallet', 'pending', 'Driver not available', 'rider', NULL, NULL, NULL, NULL, '2025-10-09 13:19:41', NULL, '2025-10-12 13:19:41', '2025-10-17 13:19:41'),
(52, 'TNKTLBDIF4', 8, NULL, 'Uttara', 23.87590000, 90.37950000, 'Farmgate', 23.75630000, 90.38890000, NULL, 'standard', 'luxury', 'cancelled', 9.00, 63.00, 60.00, 269.00, 82.00, 1.00, 411.00, 82.20, 328.80, 'cash', 'pending', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', NULL, '2025-10-02 13:19:41', '2025-10-17 15:54:52'),
(53, 'TNPHS9FEPM', 5, NULL, 'Dhanmondi', 23.74650000, 90.37630000, 'Gulshan', 23.78080000, 90.41540000, NULL, 'standard', 'bike', 'completed', 14.00, 76.00, 120.00, 409.00, 81.00, 1.00, 610.00, 122.00, 488.00, 'wallet', 'paid', NULL, NULL, '2025-09-20 13:19:41', NULL, '2025-10-05 13:19:41', '2025-09-20 13:19:41', NULL, NULL, '2025-09-28 13:19:41', '2025-10-17 13:19:41'),
(58, 'TNRTKY79SU', 5, NULL, 'Dhanmondi', 23.74650000, 90.37630000, 'Uttara', 23.87590000, 90.37950000, NULL, 'standard', 'luxury', 'cancelled', 14.00, 72.00, 97.00, 463.00, 92.00, 1.00, 652.00, 130.40, 521.60, 'card', 'pending', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', NULL, '2025-09-17 13:19:41', '2025-10-17 15:54:52'),
(59, 'TNFQ7TFCXG', 8, NULL, 'Uttara', 23.87590000, 90.37950000, 'Uttara', 23.87590000, 90.37950000, NULL, 'standard', 'auto', 'completed', 11.00, 80.00, 60.00, 276.00, 56.00, 1.00, 392.00, 78.40, 313.60, 'wallet', 'paid', NULL, NULL, '2025-10-05 13:19:41', NULL, '2025-09-21 13:19:41', '2025-10-07 13:19:41', NULL, NULL, '2025-10-04 13:19:41', '2025-10-17 13:19:41'),
(60, 'TNASECXYUN', 8, NULL, 'Gulshan', 23.78080000, 90.41540000, 'Dhanmondi', 23.74650000, 90.37630000, NULL, 'standard', 'car', 'completed', 13.00, 36.00, 88.00, 391.00, 99.00, 1.00, 578.00, 115.60, 462.40, 'card', 'paid', NULL, NULL, '2025-10-17 13:19:41', NULL, '2025-10-03 13:19:41', '2025-10-02 13:19:41', NULL, NULL, '2025-10-15 13:19:41', '2025-10-17 13:19:41'),
(61, 'TNUONKDRUR', 1, NULL, 'Test Pickup', 23.81030000, 90.41250000, 'Test Dropoff', 23.82030000, 90.42250000, '2025-10-17 14:22:53', 'standard', NULL, 'cancelled', NULL, NULL, 0.00, 0.00, 0.00, 1.00, 0.00, 0.00, 0.00, NULL, 'unpaid', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', NULL, '2025-10-17 13:22:53', '2025-10-17 15:54:52'),
(62, 'TNTLDB8BGS', 8, NULL, 'Test Pickup', 23.81030000, 90.41250000, 'Test Dropoff', 23.82030000, 90.42250000, '2025-10-17 14:22:53', 'standard', 'standard', 'cancelled', NULL, NULL, 0.00, 0.00, 0.00, 1.00, 0.00, 0.00, 0.00, NULL, 'unpaid', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', 'Test booking', '2025-10-17 13:22:53', '2025-10-17 15:54:52'),
(63, 'TNVH7ORG0L', 1, NULL, 'Test Pickup', 23.81030000, 90.41250000, 'Test Dropoff', 23.82030000, 90.42250000, '2025-10-17 14:24:43', 'standard', NULL, 'cancelled', NULL, NULL, 0.00, 0.00, 0.00, 1.00, 0.00, 0.00, 0.00, NULL, 'unpaid', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', NULL, '2025-10-17 13:24:43', '2025-10-17 15:54:52'),
(64, 'TNO1ADD8DJ', 8, NULL, 'Test Pickup', 23.81030000, 90.41250000, 'Test Dropoff', 23.82030000, 90.42250000, '2025-10-17 14:24:43', 'standard', 'standard', 'cancelled', NULL, NULL, 0.00, 0.00, 0.00, 1.00, 0.00, 0.00, 0.00, NULL, 'unpaid', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', 'Test booking', '2025-10-17 13:24:43', '2025-10-17 15:54:52'),
(66, 'TNXEBVVR3D', 1, NULL, 'Test Pickup', 23.81030000, 90.41250000, 'Test Dropoff', 23.82030000, 90.42250000, '2025-10-17 14:43:19', 'standard', NULL, 'cancelled', NULL, NULL, 0.00, 0.00, 0.00, 1.00, 0.00, 0.00, 0.00, NULL, 'unpaid', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', NULL, '2025-10-17 13:43:19', '2025-10-17 15:54:52'),
(67, 'TNQVFSIVDJ', 8, NULL, 'Test Pickup', 23.81030000, 90.41250000, 'Test Dropoff', 23.82030000, 90.42250000, '2025-10-17 14:43:19', 'standard', 'standard', 'cancelled', NULL, NULL, 0.00, 0.00, 0.00, 1.00, 0.00, 0.00, 0.00, NULL, 'unpaid', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', 'Test booking', '2025-10-17 13:43:19', '2025-10-17 15:54:52'),
(68, 'TNX8S3EQRM', 1, NULL, 'Test Pickup', 23.81030000, 90.41250000, 'Test Dropoff', 23.82030000, 90.42250000, '2025-10-17 14:44:29', 'standard', NULL, 'cancelled', NULL, NULL, 0.00, 0.00, 0.00, 1.00, 0.00, 0.00, 0.00, NULL, 'unpaid', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', NULL, '2025-10-17 13:44:29', '2025-10-17 15:54:52'),
(69, 'TNCGHOWNXN', 8, NULL, 'Test Pickup', 23.81030000, 90.41250000, 'Test Dropoff', 23.82030000, 90.42250000, '2025-10-17 14:44:29', 'standard', 'standard', 'cancelled', NULL, NULL, 0.00, 0.00, 0.00, 1.00, 0.00, 0.00, 0.00, NULL, 'unpaid', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', 'Test booking', '2025-10-17 13:44:29', '2025-10-17 15:54:52'),
(70, 'TN0TK5LVMV', 1, NULL, 'Test Pickup', 23.81030000, 90.41250000, 'Test Dropoff', 23.82030000, 90.42250000, '2025-10-17 14:47:40', 'standard', NULL, 'cancelled', NULL, NULL, 0.00, 0.00, 0.00, 1.00, 0.00, 0.00, 0.00, NULL, 'unpaid', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', NULL, '2025-10-17 13:47:40', '2025-10-17 15:54:52'),
(71, 'TNNR0HUCYV', 8, NULL, 'Test Pickup', 23.81030000, 90.41250000, 'Test Dropoff', 23.82030000, 90.42250000, '2025-10-17 14:47:40', 'standard', 'standard', 'cancelled', NULL, NULL, 0.00, 0.00, 0.00, 1.00, 0.00, 0.00, 0.00, NULL, 'unpaid', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', 'Test booking', '2025-10-17 13:47:40', '2025-10-17 15:54:52'),
(72, 'TNHMKLWYM8', 1, NULL, 'Test Pickup', 23.81030000, 90.41250000, 'Test Dropoff', 23.82030000, 90.42250000, '2025-10-17 14:48:36', 'standard', NULL, 'cancelled', NULL, NULL, 0.00, 0.00, 0.00, 1.00, 0.00, 0.00, 0.00, NULL, 'unpaid', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', NULL, '2025-10-17 13:48:36', '2025-10-17 15:54:52'),
(73, 'TNVQDUKOSN', 8, NULL, 'Test Pickup', 23.81030000, 90.41250000, 'Test Dropoff', 23.82030000, 90.42250000, '2025-10-17 14:48:36', 'standard', 'standard', 'cancelled', NULL, NULL, 0.00, 0.00, 0.00, 1.00, 0.00, 0.00, 0.00, NULL, 'unpaid', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', 'Test booking', '2025-10-17 13:48:36', '2025-10-17 15:54:52'),
(74, 'TNAZWUDGD5', 1, NULL, 'Test Pickup', 23.81030000, 90.41250000, 'Test Dropoff', 23.82030000, 90.42250000, '2025-10-17 14:49:04', 'standard', NULL, 'cancelled', NULL, NULL, 0.00, 0.00, 0.00, 1.00, 0.00, 0.00, 0.00, NULL, 'unpaid', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', NULL, '2025-10-17 13:49:04', '2025-10-17 15:54:52'),
(75, 'TNEULQE1XV', 8, NULL, 'Test Pickup', 23.81030000, 90.41250000, 'Test Dropoff', 23.82030000, 90.42250000, '2025-10-17 14:49:04', 'standard', 'standard', 'cancelled', NULL, NULL, 0.00, 0.00, 0.00, 1.00, 0.00, 0.00, 0.00, NULL, 'unpaid', 'Admin cleared all active rides', NULL, NULL, NULL, NULL, NULL, '2025-10-17 15:54:52', 'Test booking', '2025-10-17 13:49:04', '2025-10-17 15:54:52'),
(88, 'TNAFMRQVXB', 5, 10, 'Banani, Dhaka, Dhaka Division, Bangladesh', 23.79032100, 90.40769590, 'Mirpur 10, Dhaka Metropolitan, Dhaka Division, Bangladesh', 23.80958725, 90.37236257, '2025-10-18 03:57:00', 'premium', 'premium', 'completed', 10.82, 12.00, 0.00, 0.00, 0.00, 1.00, 349.04, 69.81, 279.23, 'cash', 'paid', NULL, NULL, '2025-10-17 21:58:31', '2025-10-17 21:58:48', '2025-10-17 21:59:00', '2025-10-17 21:59:22', NULL, NULL, '2025-10-17 21:58:12', '2025-10-17 21:59:22'),
(89, 'TNKJBYCYBR', 5, 10, 'Mohammadpur, Dhaka Metropolitan, Dhaka Division, Bangladesh', 23.76366830, 90.36324400, 'Motijheel, Dhaka, Dhaka Division, Bangladesh', 23.72725980, 90.42119570, '2025-10-18 05:38:00', 'premium', 'premium', 'completed', 9.20, 9.00, 0.00, 0.00, 0.00, 1.00, 304.40, 60.88, 243.52, 'cash', 'paid', NULL, NULL, '2025-10-17 23:40:52', '2025-10-17 23:52:17', '2025-10-17 23:52:30', '2025-10-17 23:52:52', NULL, NULL, '2025-10-17 23:39:56', '2025-10-17 23:52:52');

-- --------------------------------------------------------

--
-- Table structure for table `ride_assignments`
--

CREATE TABLE `ride_assignments` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `ride_id` bigint(20) UNSIGNED NOT NULL,
  `driver_id` bigint(20) UNSIGNED NOT NULL,
  `status` enum('assigned','accepted','rejected','cancelled') NOT NULL DEFAULT 'assigned',
  `assigned_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `responded_at` timestamp NULL DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `ride_assignments`
--

INSERT INTO `ride_assignments` (`id`, `ride_id`, `driver_id`, `status`, `assigned_at`, `responded_at`, `notes`, `created_at`, `updated_at`) VALUES
(17, 88, 10, 'accepted', '2025-10-17 21:58:12', '2025-10-17 21:58:31', NULL, '2025-10-17 21:58:12', '2025-10-17 21:58:31'),
(18, 89, 10, 'accepted', '2025-10-17 23:39:56', '2025-10-17 23:40:52', NULL, '2025-10-17 23:39:56', '2025-10-17 23:40:52');

-- --------------------------------------------------------

--
-- Table structure for table `ride_reviews`
--

CREATE TABLE `ride_reviews` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `transactions`
--

CREATE TABLE `transactions` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `username` varchar(50) NOT NULL,
  `email` varchar(150) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('user','driver','admin') NOT NULL DEFAULT 'user',
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `username`, `email`, `phone`, `email_verified_at`, `password`, `role`, `is_active`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, 'Admin', 'admin', 'admin@gmail.com', '01674423546', NULL, '$2y$10$y78HhnQEgydfw9.N09P07el23NCnrPrOuRUeFwPCKguRjAMgoPY3a', 'admin', 1, NULL, '2025-10-14 13:21:36', '2025-10-14 13:21:36'),
(3, 'Kamal Ahmed', 'kamal', 'kamal@driver.com', '01711454214', NULL, '$2y$10$vS1qhyHesxOeesq2bKEoVOk.tBs43Ws2jzk5C0.sBFNMcc.auEcXG', 'driver', 1, NULL, '2025-10-15 13:09:21', '2025-10-15 13:09:21'),
(5, 'Zafor', 'zafor', 'jafor@gmail.com', '015168287845', NULL, '$2y$10$wK9/n9.MzibrE9W1APoN4u8Jo4AeoZ85QsO0vsREt1PXw3rEbVstG', 'user', 1, NULL, '2025-10-15 14:27:26', '2025-10-15 14:27:26'),
(8, 'Test User', 'testuser', 'test@example.com', NULL, NULL, '$2y$10$j5/ZducsnX9d4IiHcMwC2uFf6bmWF0gkiFNiKqZc9JiVpcwg4HcR.', 'user', 1, NULL, '2025-10-17 08:46:35', '2025-10-17 08:46:35'),
(9, 'Hridoy', 'hridoy', 'hridoy@gmail.com', '01884301121', NULL, '$2y$10$viHn9yr9lEUq83r.v1ENYeofeMiZnAKK7ivrXjzFP/LkkuO3uORpi', 'driver', 1, NULL, '2025-10-17 14:55:32', '2025-10-17 14:55:32'),
(10, 'Araf Ahmed', 'araf', 'araf@gmail.com', '01634367523', NULL, '$2y$10$pQMQA3u3UrmzpEFbRckmm.YboSvtCgowtB6cJDe1dSmC7qevx0ma2', 'driver', 1, NULL, '2025-10-17 21:35:00', '2025-10-17 21:35:00');

-- --------------------------------------------------------

--
-- Table structure for table `vehicles`
--

CREATE TABLE `vehicles` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `driver_id` bigint(20) UNSIGNED NOT NULL,
  `vehicle_number` varchar(255) NOT NULL,
  `vehicle_model` varchar(255) NOT NULL,
  `vehicle_brand` varchar(255) DEFAULT NULL,
  `vehicle_year` year(4) DEFAULT NULL,
  `vehicle_color` varchar(255) DEFAULT NULL,
  `vehicle_type` varchar(255) DEFAULT NULL,
  `seating_capacity` int(11) NOT NULL DEFAULT 4,
  `registration_document` varchar(255) DEFAULT NULL,
  `insurance_document` varchar(255) DEFAULT NULL,
  `insurance_expiry` date DEFAULT NULL,
  `fitness_certificate` varchar(255) DEFAULT NULL,
  `fitness_expiry` date DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `wallet_transactions`
--

CREATE TABLE `wallet_transactions` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `disputes`
--
ALTER TABLE `disputes`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `disputes_dispute_number_unique` (`dispute_number`),
  ADD KEY `disputes_ride_id_foreign` (`ride_id`),
  ADD KEY `disputes_reported_by_foreign` (`reported_by`),
  ADD KEY `disputes_reported_against_foreign` (`reported_against`),
  ADD KEY `disputes_resolved_by_foreign` (`resolved_by`);

--
-- Indexes for table `drivers`
--
ALTER TABLE `drivers`
  ADD PRIMARY KEY (`id`),
  ADD KEY `drivers_user_id_foreign` (`user_id`),
  ADD KEY `drivers_blocked_by_foreign` (`blocked_by`),
  ADD KEY `drivers_status_index` (`status`),
  ADD KEY `drivers_is_available_index` (`is_available`),
  ADD KEY `drivers_rating_index` (`rating`),
  ADD KEY `drivers_latitude_longitude_index` (`latitude`,`longitude`),
  ADD KEY `drivers_approved_by_foreign` (`approved_by`),
  ADD KEY `drivers_rejected_by_foreign` (`rejected_by`);

--
-- Indexes for table `driver_documents`
--
ALTER TABLE `driver_documents`
  ADD PRIMARY KEY (`id`),
  ADD KEY `driver_documents_driver_id_foreign` (`driver_id`),
  ADD KEY `driver_documents_verified_by_foreign` (`verified_by`);

--
-- Indexes for table `driver_payouts`
--
ALTER TABLE `driver_payouts`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `driver_payouts_payout_number_unique` (`payout_number`),
  ADD KEY `driver_payouts_driver_id_foreign` (`driver_id`),
  ADD KEY `driver_payouts_approved_by_foreign` (`approved_by`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `notifications`
--
ALTER TABLE `notifications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `notifications_user_id_is_read_index` (`user_id`,`is_read`),
  ADD KEY `notifications_role_index` (`role`),
  ADD KEY `notifications_type_index` (`type`),
  ADD KEY `notifications_created_at_index` (`created_at`);

--
-- Indexes for table `password_resets`
--
ALTER TABLE `password_resets`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `payments_transaction_id_unique` (`transaction_id`),
  ADD KEY `payments_ride_id_foreign` (`ride_id`),
  ADD KEY `payments_user_id_foreign` (`user_id`);

--
-- Indexes for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`);

--
-- Indexes for table `ratings`
--
ALTER TABLE `ratings`
  ADD PRIMARY KEY (`id`),
  ADD KEY `ratings_ride_id_foreign` (`ride_id`),
  ADD KEY `ratings_rider_id_foreign` (`rider_id`),
  ADD KEY `ratings_driver_id_foreign` (`driver_id`);

--
-- Indexes for table `rides`
--
ALTER TABLE `rides`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `rides_ride_number_unique` (`ride_number`),
  ADD KEY `rides_rider_id_foreign` (`rider_id`),
  ADD KEY `rides_driver_id_foreign` (`driver_id`);

--
-- Indexes for table `ride_assignments`
--
ALTER TABLE `ride_assignments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `ride_assignments_ride_id_driver_id_index` (`ride_id`,`driver_id`),
  ADD KEY `ride_assignments_driver_id_status_index` (`driver_id`,`status`);

--
-- Indexes for table `ride_reviews`
--
ALTER TABLE `ride_reviews`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `transactions`
--
ALTER TABLE `transactions`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_username_unique` (`username`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- Indexes for table `vehicles`
--
ALTER TABLE `vehicles`
  ADD PRIMARY KEY (`id`),
  ADD KEY `vehicles_driver_id_foreign` (`driver_id`);

--
-- Indexes for table `wallet_transactions`
--
ALTER TABLE `wallet_transactions`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `disputes`
--
ALTER TABLE `disputes`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `drivers`
--
ALTER TABLE `drivers`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT for table `driver_documents`
--
ALTER TABLE `driver_documents`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `driver_payouts`
--
ALTER TABLE `driver_payouts`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT for table `notifications`
--
ALTER TABLE `notifications`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=72;

--
-- AUTO_INCREMENT for table `payments`
--
ALTER TABLE `payments`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=27;

--
-- AUTO_INCREMENT for table `ratings`
--
ALTER TABLE `ratings`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=32;

--
-- AUTO_INCREMENT for table `rides`
--
ALTER TABLE `rides`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=90;

--
-- AUTO_INCREMENT for table `ride_assignments`
--
ALTER TABLE `ride_assignments`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT for table `ride_reviews`
--
ALTER TABLE `ride_reviews`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `transactions`
--
ALTER TABLE `transactions`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `vehicles`
--
ALTER TABLE `vehicles`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `wallet_transactions`
--
ALTER TABLE `wallet_transactions`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `disputes`
--
ALTER TABLE `disputes`
  ADD CONSTRAINT `disputes_reported_against_foreign` FOREIGN KEY (`reported_against`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `disputes_reported_by_foreign` FOREIGN KEY (`reported_by`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `disputes_resolved_by_foreign` FOREIGN KEY (`resolved_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `disputes_ride_id_foreign` FOREIGN KEY (`ride_id`) REFERENCES `rides` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `drivers`
--
ALTER TABLE `drivers`
  ADD CONSTRAINT `drivers_approved_by_foreign` FOREIGN KEY (`approved_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `drivers_blocked_by_foreign` FOREIGN KEY (`blocked_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `drivers_rejected_by_foreign` FOREIGN KEY (`rejected_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `drivers_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `driver_documents`
--
ALTER TABLE `driver_documents`
  ADD CONSTRAINT `driver_documents_driver_id_foreign` FOREIGN KEY (`driver_id`) REFERENCES `drivers` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `driver_documents_verified_by_foreign` FOREIGN KEY (`verified_by`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `driver_payouts`
--
ALTER TABLE `driver_payouts`
  ADD CONSTRAINT `driver_payouts_approved_by_foreign` FOREIGN KEY (`approved_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `driver_payouts_driver_id_foreign` FOREIGN KEY (`driver_id`) REFERENCES `drivers` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `notifications`
--
ALTER TABLE `notifications`
  ADD CONSTRAINT `notifications_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `payments`
--
ALTER TABLE `payments`
  ADD CONSTRAINT `payments_ride_id_foreign` FOREIGN KEY (`ride_id`) REFERENCES `rides` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `payments_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `ratings`
--
ALTER TABLE `ratings`
  ADD CONSTRAINT `ratings_driver_id_foreign` FOREIGN KEY (`driver_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `ratings_ride_id_foreign` FOREIGN KEY (`ride_id`) REFERENCES `rides` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `ratings_rider_id_foreign` FOREIGN KEY (`rider_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `rides`
--
ALTER TABLE `rides`
  ADD CONSTRAINT `rides_driver_id_foreign` FOREIGN KEY (`driver_id`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `rides_rider_id_foreign` FOREIGN KEY (`rider_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `ride_assignments`
--
ALTER TABLE `ride_assignments`
  ADD CONSTRAINT `ride_assignments_driver_id_foreign` FOREIGN KEY (`driver_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `ride_assignments_ride_id_foreign` FOREIGN KEY (`ride_id`) REFERENCES `rides` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `vehicles`
--
ALTER TABLE `vehicles`
  ADD CONSTRAINT `vehicles_driver_id_foreign` FOREIGN KEY (`driver_id`) REFERENCES `drivers` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
