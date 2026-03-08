// scripts/auth.js - Updated with backend integration

// User Login


const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        try {
            const response = await fetch('api/login.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });
            
            const data = await response.json();
            
            if (data.success) {
                localStorage.setItem('currentUser', JSON.stringify(data.user));
                showNotification('Login successful! Redirecting...', 'success');
                
                setTimeout(() => {
                    if (data.role === 'admin') {
                        window.location.href = 'admin-dashboard.html';
                    } else {
                        window.location.href = 'user-dashboard.html';
                    }
                }, 1500);
            } else {
                showNotification(data.message, 'error');
            }
        } catch (error) {
            showNotification('Connection error. Please try again.', 'error');
        }
    });
}

// User Registration
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const fullName = document.getElementById('fullName').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const institution = document.getElementById('institution').value;
        
        // Validation
        if (password !== confirmPassword) {
            showNotification('Passwords do not match!', 'error');
            return;
        }
        
        if (password.length < 8) {
            showNotification('Password must be at least 8 characters long', 'error');
            return;
        }
        
        try {
            const response = await fetch('api/register.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ fullName, email, phone, password, institution })
            });
            
            const data = await response.json();
            
            if (data.success) {
                showNotification('Registration successful! Please login.', 'success');
                
                setTimeout(() => {
                    window.location.href = 'user-login.html';
                }, 2000);
            } else {
                showNotification(data.message, 'error');
            }
        } catch (error) {
            showNotification('Connection error. Please try again.', 'error');
        }
    });
}

// Admin Login
const adminLoginForm = document.getElementById('adminLoginForm');
if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const username = document.getElementById('adminUsername').value;
        const password = document.getElementById('adminPassword').value;
        const securityCode = document.getElementById('adminCode').value;
        
        try {
            const response = await fetch('api/login.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email: username, password })
            });
            
            const data = await response.json();
            
            if (data.success && data.role === 'admin') {
                localStorage.setItem('currentAdmin', JSON.stringify(data.user));
                showNotification('Admin login successful!', 'success');
                
                setTimeout(() => {
                    window.location.href = 'admin-dashboard.html';
                }, 1500);
            } else {
                showNotification('Invalid admin credentials', 'error');
            }
        } catch (error) {
            showNotification('Connection error. Please try again.', 'error');
        }
    });
}

// Logout function
async function logout(isAdmin = false) {
    try {
        const response = await fetch('api/logout.php');
        if (isAdmin) {
            localStorage.removeItem('currentAdmin');
            window.location.href = 'admin-login.html';
        } else {
            localStorage.removeItem('currentUser');
            window.location.href = 'user-login.html';
        }
    } catch (error) {
        // Fallback if API fails
        if (isAdmin) {
            localStorage.removeItem('currentAdmin');
            window.location.href = 'admin-login.html';
        } else {
            localStorage.removeItem('currentUser');
            window.location.href = 'user-login.html';
        }
    }
}