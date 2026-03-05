# Conversation summary — step-by-step (bullet points)

- Step-number 1.
    - clone the repository on your local system using git clone https://github.com/SKChanna/OmantelApp.git
    - Switch to branch name "VlanGroup-all-report" and take its latest 
       pull using "git pull origin VlanGroup-all-report" command
    - Install the node modules using "npm install" command.
    - update the AUTH_SECRET key in env with key retreived using command  "openssl rand -base64 32" 
    - make sure in schema.prisma file the datasource values  should be as follows
          provider = "postgres"
           url      = env("DATABASE_URL")
  
   
- Step-number 2. 
    - Connect to PostgreSQL using connection string: postgresql://postgres:123@localhost:5432/      cms_backup_230625 in pgAdmin 4 for a Next.js project present in the env file.
    - Step-by-step: add new server in pgAdmin 4 (
     Host=localhost,
     Port=5432, 
     Maintainance-Database=cms_backup_230625, 
     Username=postgres,
     Password=123).
    - Enable the save password
    -connect with server and the db with name "cms_backup_230625" should be visible in your pgadmin4


- Step-number 3.
    - run the following commands for Prisma ORM 
    - npx prisma generate
    - npx prisma db push


- Step-number 4.
    - Open the Next js project and run the following command
    - npm run dev 
    - the project runs on localhost:3000





- Follow-up suggestions given across conversation
    - Verify connection host, port, database name, and user/password in pgAdmin.
    - Create the database if missing (CREATE DATABASE ...).
    - Ensure Prisma provider matches the actual DB (postgresql) and DATABASE_URL is correct.
    - Add AUTH_SECRET for NextAuth and restart the server.
    - Use Prisma Studio and pgAdmin to confirm connectivity and schema state.
    - Primary Issue: NextAuth requires a secret (AUTH_SECRET) for sessions/CSRF/encryption.
    - Fix for issue related to NextAuth secret:
        - Generate a secure secret and add to .env.local as AUTH_SECRET=your_value.
        - Restart Next.js dev server (npm run dev).
        - Verify auth config loads process.env.AUTH_SECRET.