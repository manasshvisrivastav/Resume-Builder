let nameBox = document.getElementById('nameBox');
let titleBox = document.getElementById('titleBox');
let emailBox = document.getElementById('emailBox');
let summaryBox = document.getElementById('summaryBox');
let skillsBox = document.getElementById('skillsBox');
let colorBox = document.getElementById('colorBox');
let fontBox = document.getElementById('fontBox');

let resume = document.getElementById('resume');
let eduList = document.getElementById('eduList');
let projList = document.getElementById('projList');
let expList = document.getElementById('expList');

let template = 'classic';

function getValues(className) {
  let boxes = document.querySelectorAll('.' + className);
  let result = [];
  for (let i = 0; i < boxes.length; i++) {
    result.push(boxes[i].value);
  }
  return result;
}

function showList(divId, className) {
  let values = getValues(className);
  let html = '';
  for (let i = 0; i < values.length; i++) {
    if (values[i] !== '') {
      html = html + '<p>' + values[i] + '</p>';
    }
  }
  document.getElementById(divId).innerHTML = html;
}

function updatePreview() {
  document.getElementById('rName').textContent = nameBox.value || 'Your Name';
  document.getElementById('rTitle').textContent = titleBox.value || 'Job Title';
  document.getElementById('rEmail').textContent = emailBox.value;
  document.getElementById('rSummary').textContent = summaryBox.value;
  document.getElementById('rSkills').textContent = skillsBox.value;

  showList('rEdu', 'eduInput');
  showList('rProj', 'projInput');
  showList('rExp', 'expInput');

  resume.className = template;
  resume.style.setProperty('--accent', colorBox.value);
  resume.style.fontFamily = fontBox.value;

  saveData();
}

function saveData() {
  let data = {
    name: nameBox.value,
    title: titleBox.value,
    email: emailBox.value,
    summary: summaryBox.value,
    skills: skillsBox.value,
    color: colorBox.value,
    font: fontBox.value,
    template: template,
    edu: getValues('eduInput'),
    proj: getValues('projInput'),
    exp: getValues('expInput'),
  };
  localStorage.setItem('resumeData', JSON.stringify(data));
}

function addEntry(list, className, text) {
  let row = document.createElement('div');

  let box = document.createElement('input');
  box.type = 'text';
  box.className = className;
  box.value = text;
  box.addEventListener('input', updatePreview);

  let removeBtn = document.createElement('button');
  removeBtn.textContent = 'Remove';
  removeBtn.addEventListener('click', function () {
    row.remove();
    updatePreview();
  });

  row.appendChild(box);
  row.appendChild(removeBtn);
  list.appendChild(row);
}

function loadData() {
  let saved = localStorage.getItem('resumeData');

  if (saved === null) {
    // first time: one empty box in each list
    addEntry(eduList, 'eduInput', '');
    addEntry(projList, 'projInput', '');
    addEntry(expList, 'expInput', '');
    return;
  }

  let data = JSON.parse(saved);
  nameBox.value = data.name;
  titleBox.value = data.title;
  emailBox.value = data.email;
  summaryBox.value = data.summary;
  skillsBox.value = data.skills;
  colorBox.value = data.color;
  fontBox.value = data.font;
  template = data.template;

  for (let i = 0; i < data.edu.length; i++) {
    addEntry(eduList, 'eduInput', data.edu[i]);
  }
  for (let i = 0; i < data.proj.length; i++) {
    addEntry(projList, 'projInput', data.proj[i]);
  }
  for (let i = 0; i < data.exp.length; i++) {
    addEntry(expList, 'expInput', data.exp[i]);
  }
}

nameBox.addEventListener('input', updatePreview);
titleBox.addEventListener('input', updatePreview);
emailBox.addEventListener('input', updatePreview);
summaryBox.addEventListener('input', updatePreview);
skillsBox.addEventListener('input', updatePreview);
colorBox.addEventListener('input', updatePreview);
fontBox.addEventListener('change', updatePreview);

document.getElementById('addEdu').addEventListener('click', function () {
  addEntry(eduList, 'eduInput', '');
  updatePreview();
});
document.getElementById('addProj').addEventListener('click', function () {
  addEntry(projList, 'projInput', '');
  updatePreview();
});
document.getElementById('addExp').addEventListener('click', function () {
  addEntry(expList, 'expInput', '');
  updatePreview();
});

document.getElementById('classicBtn').addEventListener('click', function () {
  template = 'classic';
  updatePreview();
});
document.getElementById('modernBtn').addEventListener('click', function () {
  template = 'modern';
  updatePreview();
});

document.getElementById('printBtn').addEventListener('click', function () {
  window.print();
});

loadData();
updatePreview();
