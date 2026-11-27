# Portfolio (HTML · CSS · PHP · JS)

## Open the portfolio
Double-click `open-portfolio.bat`. It starts a local PHP server and opens the portfolio at http://127.0.0.1:8000. Keep the `assets/`, `image/`, `cert/`, `hackathon/`, `results/`, and `projects/` folders beside it so photos, certificates, and project links continue to work.

## Run it locally
PHP files will not run when opened directly as `file:///...`. Open the site through the local server using the batch file above. Alternatively, start Apache in XAMPP and open the project from `htdocs`.

PHP project files that use a database also need their database service running and the project's database imported. The PHP server does not configure project databases automatically.

## Where to edit
| What | File |
|---|---|
| Portfolio content and Diploma/Degree project cards | `index.html` |
| Colours, fonts, spacing | top of `assets/css/style.css` (`:root`) |
| Menu, scroll effects, document previews | `assets/js/main.js` |

Project cards link to files inside `projects/Diploma/` and `projects/Degree/`. Some project files need their original software to open, such as a PHP server, Java/NetBeans, or Cisco Packet Tracer.

## Structure
```
index.html         standalone portfolio: about, project links, skills, education, experience, certificates, contact
assets/css|js      styles and interactions
image/             profile photo
cert/, hackathon/  certificates
results/           academic transcripts
projects/          Diploma and Degree coursework files
```

## Deploying
Needs PHP 8.1+. Any shared host with PHP works (e.g. InfinityFree, Hostinger). GitHub Pages will **not** run PHP.
