# نشر المشروع / Publishing checklist

This package is locally prepared and is not yet hosted publicly.

1. Sign in or create an account at https://github.com/.
2. Review the source, README and proposed MIT license. Confirm your right to publish all included material.
3. Create a **public** repository named `khawaji-edutech` at https://github.com/new, without initializing a README, license, or gitignore if pushing the existing local repository.
4. Extract the ZIP. Open a terminal in the `khawaji-edutech` folder.
5. Run `npm test`, then initialize Git and commit if needed:

```sh
git init -b main
git add .
git commit -m "Initial public prototype"
git remote add origin https://github.com/YOUR_USERNAME/khawaji-edutech.git
git push -u origin main
```

Replace YOUR_USERNAME with your real username. Authenticate using GitHub's own flow. The repository URL is only valid once you have created it and successfully uploaded the files.

Alternatively, use the GitHub web interface to upload the extracted files, preserving paths including .github/workflows/ci.yml. Verify the repository is public and check the Actions test run. Do not publish private school data.

## Application wording

Only after publication, use the verified public repository URL in the official OpenAI application.

> I am an educator based in Jeddah, Saudi Arabia, developing an Arabic-first school administration toolkit. My newly released prototype provides local demonstration workflows for attendance, teacher substitutions, circular acknowledgments and report management. It includes bilingual documentation, synthetic data and automated rule tests. I intend to expand the project responsibly and use Codex to improve test coverage, accessibility, documentation and security design. The project is early-stage; I do not claim adoption or community activity that has not been measured.

A new public repository alone does not guarantee eligibility or acceptance. Report only verified maintenance activity, contributions and usage.
