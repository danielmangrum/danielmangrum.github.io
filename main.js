/**
 * Daniel Mangrum - Academic Website
 * Main JavaScript functionality
 */

document.addEventListener('DOMContentLoaded', function() {
    // Mobile navigation toggle
    initMobileNav();

    // Expandable sections (abstracts, main points)
    initExpandableSections();

    // Smooth scroll for anchor links
    initSmoothScroll();

    // Topic filters for blog posts
    initTopicFilters();
});

/**
 * Mobile Navigation
 */
function initMobileNav() {
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            navToggle.classList.toggle('active');

            // Update aria-expanded
            const isExpanded = navLinks.classList.contains('active');
            navToggle.setAttribute('aria-expanded', isExpanded);
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(function(link) {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
                navLinks.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    }
}

/**
 * Expandable Sections (Abstracts and Main Points)
 */
function initExpandableSections() {
    const toggleButtons = document.querySelectorAll('.expand-toggle');

    toggleButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const targetContent = document.getElementById(targetId);

            if (targetContent) {
                // Toggle active classes
                this.classList.toggle('active');
                targetContent.classList.toggle('active');

                // Update button text based on state
                const isExpanded = targetContent.classList.contains('active');

                // Update aria-expanded
                this.setAttribute('aria-expanded', isExpanded);

                // Pause any video inside a panel that was just closed
                if (!isExpanded) {
                    targetContent.querySelectorAll('video').forEach(function(v) { v.pause(); });
                }
            }
        });
    });
}

/**
 * Smooth Scroll for Anchor Links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');

            if (targetId !== '#') {
                const targetElement = document.querySelector(targetId);

                if (targetElement) {
                    e.preventDefault();

                    // Calculate offset for fixed header
                    const navHeight = document.querySelector('.nav').offsetHeight;
                    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });

                    // Update URL hash without jumping
                    history.pushState(null, null, targetId);
                }
            }
        });
    });
}

/**
 * Topic Filters for Blog Posts
 */
function initTopicFilters() {
    const filterContainer = document.getElementById('topic-filters');
    if (!filterContainer) return;

    const filterTabs = filterContainer.querySelectorAll('.filter-tab');
    const blogItems = document.querySelectorAll('.blog-item');
    const yearGroups = document.querySelectorAll('.year-group');

    filterTabs.forEach(function(tab) {
        tab.addEventListener('click', function() {
            const topic = this.getAttribute('data-topic');

            // Update active tab
            filterTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            // Filter blog items
            if (topic === 'all') {
                blogItems.forEach(item => item.classList.remove('hidden'));
            } else {
                blogItems.forEach(function(item) {
                    const itemTopics = item.getAttribute('data-topics') || '';
                    if (itemTopics.includes(topic)) {
                        item.classList.remove('hidden');
                    } else {
                        item.classList.add('hidden');
                    }
                });
            }

            // Hide year groups that have no visible items
            yearGroups.forEach(function(group) {
                const visibleItems = group.querySelectorAll('.blog-item:not(.hidden)');
                if (visibleItems.length === 0) {
                    group.classList.add('hidden');
                } else {
                    group.classList.remove('hidden');
                }
            });
        });
    });
}

/**
 * Utility: Check if element is in viewport
 */
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}
