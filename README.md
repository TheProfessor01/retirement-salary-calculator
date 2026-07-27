# Retirement Salary Calculator

A lightweight, responsive calculator that shows what a desired salary in a
future retirement year would be worth in present-day dollars after adjusting
for inflation. It runs entirely in the browser and uses plain HTML, CSS, and
JavaScript.

## How the calculation works

The calculator first finds the number of years until retirement:

```text
yearsUntilRetirement = retirementYear - currentYear
```

It converts the inflation percentage to a decimal, then applies the
present-value formula:

```text
presentValue = futureSalary / (1 + inflationRate) ^ yearsUntilRetirement
```

For example, with a current year of 2026, retirement in 2056, a future salary
of $100,000, and annual inflation of 2.5%:

```text
$100,000 / (1.025 ^ 30) = $47,674.26
```

The interface rounds displayed U.S. currency to the nearest dollar while the
underlying calculation retains full precision.

## Run locally

No dependencies or build step are required.

Option 1: Double-click `index.html` to open it in your default browser.

Option 2: From this project folder, start a small local web server:

```bash
python3 -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000).

## Deploy free with GitHub Pages

1. Create a new GitHub repository and add these four project files.
2. Push the files to the repository's default branch.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the default branch and the `/ (root)` folder, then save.
6. GitHub will provide the public site URL after the Pages build completes.

No API keys, account system, database, or external financial service are used.
