# 📑 **Setup FTP Server & Serve Images with NGINX on Rocky Linux**

This guide will walk you through setting up an **FTP server** (vsftpd) to handle image uploads and configuring **NGINX** to serve those images from a server directory.

## Prerequisites

- Rocky Linux server
- Root access to the server

---

## 📁 1. **Create Image Upload Directory**

We will create a directory where images will be uploaded via FTP and served via NGINX.

```bash
# Create the directory to store images
sudo mkdir -p /var/www/portal-images

# Set ownership to nginx user (this can be modified based on your NGINX configuration)
sudo chown -R nginx:nginx /var/www/portal-images

# Set read/write permissions for the directory
sudo chmod -R 755 /var/www/portal-images
📦 2. Install vsftpd (FTP Server)
vsftpd will be used to handle FTP uploads.

bash
Copy
Edit
# Install vsftpd
sudo dnf install -y vsftpd

# Enable and start the vsftpd service
sudo systemctl enable vsftpd
sudo systemctl start vsftpd
⚙️ 3. Configure vsftpd for FTP Access
Edit the vsftpd configuration file to ensure the server is configured to allow uploads and passive FTP mode.

bash
Copy
Edit
# Backup the original configuration file
sudo cp /etc/vsftpd/vsftpd.conf /etc/vsftpd/vsftpd.conf.bak

# Modify vsftpd configuration
sudo tee /etc/vsftpd/vsftpd.conf > /dev/null <<EOF
listen=YES
anonymous_enable=NO
local_enable=YES
write_enable=YES
local_umask=022
dirmessage_enable=YES
xferlog_enable=YES
connect_from_port_20=YES
chroot_local_user=YES

# Passive Mode Settings
pasv_enable=YES
pasv_min_port=30000
pasv_max_port=30100
pasv_address=<SERVER_PUBLIC_IP>  # Replace with your server's external IP

# Set the FTP upload directory
user_sub_token=\$USER
local_root=/var/www/portal-images

allow_writeable_chroot=YES
EOF
👤 4. Create FTP User
Create a dedicated user to handle FTP uploads, ensuring the user is restricted from logging in via SSH.

bash
Copy
Edit
# Create a new FTP user
sudo useradd ftpuser -d /var/www/portal-images

# Set the password for the FTP user
echo "ftpuser:ftp-password" | sudo chpasswd

# Restrict the user from shell access
sudo usermod -s /sbin/nologin ftpuser
🔥 5. Allow FTP Ports in Firewall
Allow FTP and passive mode ports through the firewall.

bash
Copy
Edit
# Allow FTP control connection port 21
sudo firewall-cmd --permanent --add-port=21/tcp

# Allow passive FTP ports (30000-30100)
sudo firewall-cmd --permanent --add-port=30000-30100/tcp

# Reload firewall settings
sudo firewall-cmd --reload
🌐 6. Install & Configure NGINX to Serve Images
NGINX will serve images from /var/www/portal-images via HTTP.

bash
Copy
Edit
# Install NGINX
sudo dnf install -y nginx

# Enable and start the NGINX service
sudo systemctl enable nginx
sudo systemctl start nginx
NGINX Configuration
Create a custom NGINX configuration file to serve images.

bash
Copy
Edit
# Create the NGINX configuration file
sudo tee /etc/nginx/conf.d/portal-images.conf > /dev/null <<EOF
server {
    listen 8081;
    server_name localhost;

    location /portal-images/ {
        alias /var/www/portal-images/;
        autoindex on;
    }
}
EOF
🔄 7. Restart NGINX
After creating the configuration file, test the NGINX configuration and restart the service.

bash
Copy
Edit
# Test NGINX configuration
sudo nginx -t

# Restart NGINX to apply changes
sudo systemctl restart nginx
🔓 8. Allow Port 8081 in Firewall
Allow NGINX to listen on port 8081 to serve images.

bash
Copy
Edit
# Open port 8081 in the firewall for NGINX
sudo firewall-cmd --permanent --add-port=8081/tcp

# Reload firewall to apply changes
sudo firewall-cmd --reload
✅ Verify Setup
1. Test FTP Upload
You can now upload images to the server via FTP using the following credentials:

FTP Server: <SERVER_IP>

Username: ftpuser

Password: ftp-password

Upload Directory: /var/www/portal-images

2. Test NGINX Image Serving
Once the images are uploaded, you can access them via the URL:

arduino
Copy
Edit
http://<SERVER_IP>:8081/portal-images/image.jpg
🛠️ Troubleshooting
Permission Denied on Port 8081: Check SELinux settings and make sure port 8081 is allowed with semanage.

bash
Copy
Edit
sudo semanage port -a -t http_port_t -p tcp 8081
Firewall Issues: Ensure the required ports (21, 30000-30100, and 8081) are open.

bash
Copy
Edit
sudo firewall-cmd --reload
```
