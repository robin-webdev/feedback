<?php
/*
 * Plugin Name: Feedback Widget
 * Description: A floating feedback form for visitors
 * Version: 1.0.0
 * Author: Robin Ranga
 */

if (!defined('ABSPATH')) exit;

// Enqueue on frontend 
add_action('wp_enqueue_scripts', function() {
    $asset = require __DIR__ . '/build/Main.asset.php';
    wp_enqueue_script('feedback-main', plugins_url('build/Main.js', __FILE__), $asset['dependencies'], $asset['version'], true);
    wp_enqueue_style('feedback-style', plugins_url('build/feedback-style.css', __FILE__));

    wp_localize_script('feedback-main', 'feedbackAdmin', array(
        'root'  => esc_url_raw(rest_url())
    ));
});

// Create DB table
register_activation_hook(__FILE__, function() {
    global $wpdb;
    $charset = $wpdb->get_charset_collate();
    require_once ABSPATH . 'wp-admin/includes/upgrade.php';
    dbDelta("CREATE TABLE {$wpdb->prefix}feedback_submissions (
        id BIGINT(20) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL,
        feedback TEXT NOT NULL,
        category VARCHAR(50) NOT NULL,
        rating TINYINT(1) NOT NULL DEFAULT 0,
        submitted_at DATETIME DEFAULT CURRENT_TIMESTAMP
    ) $charset;");
});

// REST API
add_action('rest_api_init', function() {

    register_rest_route('feedback-widget/v1', '/submit', [
        'methods'             => 'POST',
        'callback'            => function(WP_REST_Request $r) {
            global $wpdb;
            $inserted = $wpdb->insert(
                $wpdb->prefix . 'feedback_submissions',
                [
                    'name'     => sanitize_text_field($r->get_param('name')),
                    'email'    => sanitize_email($r->get_param('email')),
                    'feedback' => sanitize_textarea_field($r->get_param('feedback')),
                    'category' => sanitize_text_field($r->get_param('category')),
                    'rating'   => intval($r->get_param('rating')),
                ]
            );
            return $inserted
                ? rest_ensure_response(['success' => true])
                : new WP_Error('db_error', 'Could not save', ['status' => 500]);
        },
        'permission_callback' => '__return_true',
    ]);

    // Get all submissions
    register_rest_route('feedback-widget/v1', '/submissions', [
        'methods'             => 'GET',
        'callback'            => function() {
            global $wpdb;
            return rest_ensure_response(
                $wpdb->get_results("SELECT * FROM {$wpdb->prefix}feedback_submissions ORDER BY submitted_at ASC")
            );
        },
        'permission_callback' => function() {
            return current_user_can('manage_options');
        },
    ]);
});

// Admin page 
add_action('admin_menu', function() {
    add_menu_page('Feedback', 'Feedback', 'manage_options', 'feedback-widget', function() {
        echo '<div id="feedback-admin-root"></div>';
    }, 'dashicons-format-chat', 30);
});

add_action('admin_enqueue_scripts', function($hook) {
    if ($hook !== 'toplevel_page_feedback-widget') return;
    $asset = require __DIR__ . '/build/Admin.asset.php';
    wp_enqueue_script('feedback-admin', plugins_url('build/Admin.js', __FILE__), $asset['dependencies'], $asset['version'], true);
    wp_enqueue_style('feedback-style', plugins_url('build/feedback-style.css', __FILE__));
    // Pass nonce to React for authenticated requests
    wp_localize_script('feedback-admin', 'feedbackAdmin', array(
            'nonce'  => wp_create_nonce('wp_rest'),
            'root'  => esc_url_raw(rest_url())
        ));
});
