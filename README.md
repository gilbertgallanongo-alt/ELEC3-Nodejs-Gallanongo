# ELEC 3 - Node.js Programming

**Student:** GALLANONGO, GILBERT B.  
**Section:** IV-BSIT B  
**Submission branch:** `set-1`

## Set 1 activities

| Activity | Folder | Description |
| --- | --- | --- |
| N1: Project Setup | [n1-setup](set1/n1-setup/) | npm project, dependencies, and student information output |
| N2: Modular Calculator | [n2-calculator](set1/n2-calculator/) | Separate operations and result formatter modules |
| N3: File Manager | [n3-file-manager](set1/n3-file-manager/) | Create, read, update, delete, and list text files |

## Installation and execution

Install Node.js and npm. Run the commands below from the repository root unless a `cd` command is shown.

### N1: Project Setup

```sh
cd set1/n1-setup
npm ci
npm start
```

Optional development mode: `npm run dev` (stop with Ctrl+C). Return to the root with `cd ../..`.

[N1 answers status](set1/n1-setup/N1_answers.md): the original questions and answers were not available during repository verification; this item still requires completion against the instructor's activity sheet.

![Screenshot](set1/n1-setup/screenshots/03-n1-start.png)

### N2: Modular Calculator

No dependency installation is required; this activity uses local modules and Node.js's built-in `os` module.

```sh
node set1/n2-calculator/index.js add 10 5
node set1/n2-calculator/index.js subtract 10 5
node set1/n2-calculator/index.js multiply 10 5
node set1/n2-calculator/index.js divide 10 5
node set1/n2-calculator/index.js average 10 20 30
```

The first four operations require exactly two numbers; `average` accepts one or more. Invalid input and division by zero print an error and exit with status 1.

![Screenshot](set1/n2-calculator/screenshots/04-n2-operations.png)

### N3: File Manager

No dependency installation is required; this activity uses Node.js's built-in `fs` and `path` modules. Files are stored in `set1/n3-file-manager/files/`.

```sh
node set1/n3-file-manager/index.js create submission-demo.txt "Hello Node.js"
node set1/n3-file-manager/index.js read submission-demo.txt
node set1/n3-file-manager/index.js update submission-demo.txt "Updated content"
node set1/n3-file-manager/index.js list files
node set1/n3-file-manager/index.js delete submission-demo.txt
```

The current CLI requires a filename argument for every command, so use the extra `files` argument with `list`. Create and update replace file contents; use a new demo filename to preserve existing examples.

![Screenshot](set1/n3-file-manager/screenshots/08-n3-list.png)

## Repository notes

Each activity has its own `screenshots/` directory. npm dependencies are installed locally and excluded by the root `.gitignore`, along with `.env` and OS junk files. The original 10 commits are retained unchanged; submission documentation and cleanup are added in a new commit.
