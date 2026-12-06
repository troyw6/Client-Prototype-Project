# CS208 Full Stack Final Project - Downtown Donuts Website

- Name: Troy Walter
- GitHub: (https://github.com/troyw6)
- Term: Fall 2026

## Project Description

This is my full-stack final project for CS208: a prototype website redesign for
Downtown Donuts, a family-owned donut and coffee shop that has been serving the
downtown community since 1992. The site showcases the shop's menu, shares its
story, links customers to online ordering (UberEats, DoorDash, GrubHub), and
lets visitors read and post comments.

The application uses Node.js and Express for the backend, Pug for the page
templates, and MariaDB (MySQL) for the database. All styling is hand-written
CSS with no frameworks.

### Pages

| Page              | Route       | Description                                                  |
| ----------------- | ----------- | ------------------------------------------------------------ |
| Landing Page      | `/`         | Hero, online ordering links, favorites and a story teaser    |
| Menu              | `/menu`     | Donuts, coffee, drinks and breakfast items                   |
| About Us          | `/about`    | The shop's history as a family business since 1992           |
| Customer Comments | `/comments` | Read and post comments, 10 per page, saved in the database   |

### Project Structure

```
app.js                      Express setup, middleware and error handling
bin/db.js                   Database connection settings
routes/index.js             Page routes and the comments GET/POST routes
views/                      Pug templates (layout, pages and error page)
public/stylesheets/         Hand-written CSS
public/javascripts/         Browser script for the comment form
setup_scripts/              Database install and table scripts
```

## Setup Instructions

Please read these steps carefully, because some of the setup only needs to be
done once per Codespace.

### 1. Get the Code

Open the repository in a new GitHub Codespace, or clone it:

```bash
git clone https://github.com/troyw6/Client-Prototype-Project.git
cd Client-Prototype-Project
```

### 2. Install the Database

Run the `install_db.sh` script in the `setup_scripts` directory. This script
installs MariaDB and starts the server. You only need to run it once per
Codespace.

```bash
./setup_scripts/install_db.sh
```

Answer the script's questions as follows:

- Switch to unix_socket authentication [Y/n] **n**
- Change the root password? [Y/n] **Y** (set the password to `12345`)
- Remove anonymous users? [Y/n] **Y**
- Disallow root login remotely? [Y/n] **Y**
- Remove test database and access to it? [Y/n] **Y**
- Reload privilege tables now? [Y/n] **Y**

Check that the database is running:

```bash
sudo service mariadb status
```

### 3. Create the Comments Table

Create the database and the `comments` table (password `12345`):

```bash
sudo mysql -u root -p < ./setup_scripts/create_comments_table.sql
```

Optionally, add 12 sample comments so you can see pagination right away:

```bash
sudo mysql -u root -p < ./setup_scripts/seed_comments.sql
```

Check that the table was created. You should see `id`, `name`, `message` and
`created_at`:

```bash
mysql -u root -p cs208demo -e 'DESCRIBE comments;'
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Run the Application

```bash
npm start
```

This starts the server with `nodemon`, which automatically restarts it when you
save changes to a file.

### 6. Open the Application

The app runs on port 3000. On Codespaces, open the **Ports** tab and open the
forwarded port 3000 in your browser. If you are running locally, go to
[http://localhost:3000](http://localhost:3000).

## Design Decisions

<!--
At least 3, in your own words. For each one: what you chose, and WHY,
referencing the client brief or brand guidelines where you can.
Ideas to consider as you build: how you used the color palette, where
Italianno vs. Montserrat appears, how the menu is laid out, the mobile
navigation, how you made it feel "cozy, minimal, modern".
-->

### 1. TODO

### 2. TODO

### 3. TODO

## Edge Cases

<!-- Describe how YOUR code handles each one, once it's built. -->

### Server or API is unreachable

TODO

### Comment containing only whitespace

TODO

### Extremely long input (e.g., 10,000 characters)

TODO

### Rapidly double-clicking the submit button

TODO

## Challenges & Learnings

<!--
At least 2 specific technical challenges. For each: what went wrong,
what you tried that DIDN'T work, and what finally fixed it.
Tip: jot these down in a notes file as they happen.
-->

### 1. TODO

### 2. TODO

## Troubleshooting

### Restarting a Codespace

When a Codespace stops or restarts, your files and database data are kept, but
the database server stops. If you see
`ERROR 2002 (HY000): Can't connect to local server through socket`, start it
again, then start the app:

```bash
sudo service mariadb start
npm start
```

You do not need to rerun the install or table scripts.

### Database User and Password

If you have trouble connecting to the database, check that the user and
password in `bin/db.js` match what you set during the install script. If you used
the setup steps above as written, you should not need to change anything.

### Make Sure the Database Is Running

If the database isn't responding, check its status with
`sudo service mariadb status`. If it isn't running, start it with:

```bash
sudo service mariadb start
```

If MariaDB isn't installed at all (for example, in a new Codespace), run
`./setup_scripts/install_db.sh` again.

### Missing Database or Table

If you see `Unknown database 'cs208demo'` or
`Table 'cs208demo.comments' doesn't exist`, rerun
`create_comments_table.sql` from step 3. It creates both.

### No Database Selected

If `DESCRIBE comments;` says no database is selected, put the database name in
the command: `mysql -u root -p cs208demo -e 'DESCRIBE comments;'`.

### Starting Over

If nothing else works, commit and push your changes, delete the Codespace from
the [Codespaces dashboard](https://github.com/codespaces), and create a new one
from the same repository.

![Delete Codespace](codespaces-delete.png)

## Citations

- **Starter code:** CS208 full-stack template provided by the course
  (Node.js, Express, Pug, MariaDB), including the database setup scripts.
- **Client assets:** Downtown Donuts Brand Guidelines, logo, and menu PDF,
  provided with the assignment.
- **Fonts:** [Italianno](https://fonts.google.com/specimen/Italianno) and
  [Montserrat](https://fonts.google.com/specimen/Montserrat) from Google Fonts.
- **AI assistance:** Claude (Anthropic) helped with the README outline, page
  templates, stylesheet starting point, and the comments routes and form
  script. <!-- Describe this in your own words and check your course's AI policy. -->
<!-- Add every tutorial, docs page, Stack Overflow answer, font, or image you use. -->