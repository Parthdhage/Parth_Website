# Changes and explanation

The asset preparation step deleted the one-page PDF and only copied the master résumé. It now copies both. The header points to the short PDF, the footer offers both, and tests compare the built PDFs byte-for-byte with the source assets. This checks the actual publication output rather than merely the existence of an unused file in Git.

Student model values were updated from the reproducible training report. The page reads a small evaluation JSON instead of duplicated hardcoded comparison values, identifies the 0–4 GPA scale, and labels the old notebook chart as historical. The emotion test accuracy is listed separately from validation accuracy; neither is a universal real-world performance promise.

To demonstrate, run npm run check, open the built site, download each résumé and inspect the GPA case study. The visual design was retained. No new credentials, experience or business outcomes were invented. The maintenance used coding-assistant help; you should be able to explain which file the asset script copies and why a build-output test catches a broken link.
