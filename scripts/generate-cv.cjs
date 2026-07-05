const htmlPdf = require('html-pdf-node');
const fs = require('fs');
const path = require('path');
const ejs = require('ejs');
const cvData = require('./cv-data.cjs');

const template = fs.readFileSync(path.join(__dirname, 'cv-template.html'), 'utf8');
const html = ejs.render(template, cvData);

const outputPath = path.join(__dirname, '..', 'public', 'files', 'Bryan_Juanacio_CV.pdf');

const file = {
  content: html
};

const options = {
  format: 'A4',
  printBackground: true,
  margin: {
    top: '10mm',
    bottom: '10mm',
    left: '15mm',
    right: '15mm'
  },
  path: outputPath
};

htmlPdf.generatePdf(file, options).then(() => {
  console.log('CV PDF generated successfully!');
  console.log('Output:', outputPath);

  if (fs.existsSync(outputPath)) {
    console.log('File exists, size:', fs.statSync(outputPath).size);
  } else {
    console.log('File was NOT created at:', outputPath);
  }
}).catch(err => {
  console.error('Error generating PDF:', err);
  process.exit(1);
});
