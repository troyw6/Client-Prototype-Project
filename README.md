# CS208 Full Stack Final Project - Downtown Donuts Website

- Name: Troy Walter
- GitHub:(https://github.com/troyw6)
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

| Page              | Route       | Description                                      |
| ----------------- | ----------- | ------------------------------------------------ |
| Landing Page      | `/`         | TODO                                             |
| Menu              | `/menu`     | TODO                                             |
| About Us          | `/about`    | TODO                                             |
| Customer Comments | `/comments` | TODO                                             |

<!-- Update the routes above to match what you actually build. -->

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

### 3. Create the Database Tables

Create the tables by running the following command (password `12345`):

```bash
sudo mysql -u root -p < ./setup_scripts/create_demo_table.sql
```

Check that the database was created. You should see `cs208demo` in the list:

```bash
mysql -u root -p -e 'show databases;'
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

### Database User and Password

If you have trouble connecting to the database, check that the user and
password in `db.js` match what you set during the install script. If you used
the setup steps above as written, you should not need to change anything.

### Make Sure the Database Is Running

If the database isn't responding, check its status with
`sudo service mariadb status`. If it isn't running, start it with:

```bash
sudo service mariadb start
```

If MariaDB isn't installed at all (for example, in a new Codespace), run
`./setup_scripts/install_db.sh` again.

### Missing `cs208demo` Database

If `cs208demo` doesn't appear when you run `show databases;`, rerun step 3
to create it.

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
<!-- Add every tutorial, docs page, Stack Overflow answer, font, or image you use. -->