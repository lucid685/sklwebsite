// Simple data storage using localStorage
let portfolioData = JSON.parse(localStorage.getItem('portfolioData')) || {
    profile: {
        name: "Alex Johnson",
        title: "Software Developer",
        location: "New York, USA",
        bio: "Passionate developer with expertise in web technologies and data analysis. Always eager to learn new skills and take on challenging projects.",
        email: "alex@example.com",
        phone: "+1 (234) 567-8900"
    },
    education: [
        {
            school: "University of Technology",
            degree: "Computer Science",
            years: "2019-2023",
            gpa: "3.8/4.0",
            description: "Bachelor of Science in Computer Science with honors"
        }
    ],
    certificates: [
        {
            name: "Web Development Certification",
            organization: "FreeCodeCamp",
            year: "2023"
        }
    ],
    skills: {
        technical: ["HTML/CSS", "JavaScript", "Python"],
        soft: ["Communication", "Teamwork", "Problem Solving"]
    },
    grades: [
        { subject: "Data Structures", grade: "A", year: "2022" }
    ]
};

// Initialize the page
function initPage() {
    loadProfile();
    loadEducation();
    loadCertificates();
    loadSkills();
    loadGrades();
    setCurrentDate();
}

// Load profile data
function loadProfile() {
    document.getElementById('profile-name').textContent = portfolioData.profile.name;
    document.getElementById('profile-title').textContent = portfolioData.profile.title;
    document.getElementById('profile-location').textContent = portfolioData.profile.location;
    document.getElementById('profile-bio').textContent = portfolioData.profile.bio;
    document.getElementById('profile-email').textContent = portfolioData.profile.email;
    document.getElementById('profile-phone').textContent = portfolioData.profile.phone;
}

// Load education data
function loadEducation() {
    const educationList = document.getElementById('education-list');
    educationList.innerHTML = '';
    
    portfolioData.education.forEach(edu => {
        const eduItem = document.createElement('div');
        eduItem.className = 'education-item';
        eduItem.innerHTML = `
            <h3>${edu.school}</h3>
            <p class="meta">${edu.degree} | ${edu.years}</p>
            <p class="meta">GPA: ${edu.gpa}</p>
            <p>${edu.description || ''}</p>
        `;
        educationList.appendChild(eduItem);
    });
}

// Load certificates data
function loadCertificates() {
    const certificatesList = document.getElementById('certificates-list');
    certificatesList.innerHTML = '';
    
    portfolioData.certificates.forEach(cert => {
        const certItem = document.createElement('div');
        certItem.className = 'certificate-item';
        certItem.innerHTML = `
            <h3>${cert.name}</h3>
            <p class="meta">${cert.organization} | ${cert.year}</p>
            <a href="#" class="btn-view">View Certificate</a>
        `;
        certificatesList.appendChild(certItem);
    });
}

// Load skills data
function loadSkills() {
    const techSkillsList = document.getElementById('technical-skills-list');
    const softSkillsList = document.getElementById('soft-skills-list');
    
    techSkillsList.innerHTML = '';
    softSkillsList.innerHTML = '';
    
    portfolioData.skills.technical.forEach(skill => {
        const skillTag = document.createElement('span');
        skillTag.className = 'skill-tag';
        skillTag.textContent = skill;
        techSkillsList.appendChild(skillTag);
    });
    
    portfolioData.skills.soft.forEach(skill => {
        const skillTag = document.createElement('span');
        skillTag.className = 'skill-tag';
        skillTag.textContent = skill;
        softSkillsList.appendChild(skillTag);
    });
}

// Load grades data
function loadGrades() {
    const gradesTable = document.getElementById('grades-table');
    gradesTable.innerHTML = '';
    
    portfolioData.grades.forEach(grade => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${grade.subject}</td>
            <td>${grade.grade}</td>
            <td>${grade.year}</td>
        `;
        gradesTable.appendChild(row);
    });
}

// Set current date in footer
function setCurrentDate() {
    const now = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('current-date').textContent = now.toLocaleDateString('en-US', options);
}

// Show add form modal
function showAddForm(type) {
    const modal = document.getElementById('add-modal');
    const modalTitle = document.getElementById('modal-title');
    const formFields = document.getElementById('form-fields');
    
    modalTitle.textContent = `Add ${type.charAt(0).toUpperCase() + type.slice(1)}`;
    
    let fieldsHTML = '';
    
    switch(type) {
        case 'education':
            fieldsHTML = `
                <input type="text" id="add-school" placeholder="School/University" required>
                <input type="text" id="add-degree" placeholder="Degree/Field of Study" required>
                <input type="text" id="add-years" placeholder="Years (e.g., 2020-2024)" required>
                <input type="text" id="add-gpa" placeholder="GPA/Grade">
                <textarea id="add-description" placeholder="Description" rows="3"></textarea>
            `;
            break;
        case 'certificates':
            fieldsHTML = `
                <input type="text" id="add-cert-name" placeholder="Certificate Name" required>
                <input type="text" id="add-cert-org" placeholder="Issuing Organization" required>
                <input type="text" id="add-cert-year" placeholder="Year Earned" required>
                <textarea id="add-cert-desc" placeholder="Description (optional)" rows="3"></textarea>
            `;
            break;
        case 'skills':
            fieldsHTML = `
                <input type="text" id="add-skill-name" placeholder="Skill Name" required>
                <select id="add-skill-type" required>
                    <option value="">Select Type</option>
                    <option value="technical">Technical Skill</option>
                    <option value="soft">Soft Skill</option>
                </select>
            `;
            break;
        case 'grades':
            fieldsHTML = `
                <input type="text" id="add-grade-subject" placeholder="Subject" required>
                <input type="text" id="add-grade-grade" placeholder="Grade" required>
                <input type="text" id="add-grade-year" placeholder="Year" required>
            `;
            break;
    }
    
    formFields.innerHTML = fieldsHTML;
    modal.style.display = 'block';
}

// Close modal
function closeModal() {
    document.getElementById('add-modal').style.display = 'none';
}

// Handle form submission
document.getElementById('add-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const modalTitle = document.getElementById('modal-title').textContent;
    
    if (modalTitle.includes('Education')) {
        addEducationItem();
    } else if (modalTitle.includes('Certificate')) {
        addCertificateItem();
    } else if (modalTitle.includes('Skill')) {
        addSkillItem();
    } else if (modalTitle.includes('Grade') || modalTitle.includes('Record')) {
        addGradeItem();
    }
    
    closeModal();
});

// Add education item
function addEducationItem() {
    const newEdu = {
        school: document.getElementById('add-school').value,
        degree: document.getElementById('add-degree').value,
        years: document.getElementById('add-years').value,
        gpa: document.getElementById('add-gpa').value,
        description: document.getElementById('add-description').value
    };
    
    portfolioData.education.push(newEdu);
    saveData();
    loadEducation();
}

// Add certificate item
function addCertificateItem() {
    const newCert = {
        name: document.getElementById('add-cert-name').value,
        organization: document.getElementById('add-cert-org').value,
        year: document.getElementById('add-cert-year').value,
        description: document.getElementById('add-cert-desc').value
    };
    
    portfolioData.certificates.push(newCert);
    saveData();
    loadCertificates();
}

// Add skill item
function addSkillItem() {
    const skillName = document.getElementById('add-skill-name').value;
    const skillType = document.getElementById('add-skill-type').value;
    
    if (skillType === 'technical') {
        portfolioData.skills.technical.push(skillName);
    } else {
        portfolioData.skills.soft.push(skillName);
    }
    
    saveData();
    loadSkills();
}

// Add grade item
function addGradeItem() {
    const newGrade = {
        subject: document.getElementById('add-grade-subject').value,
        grade: document.getElementById('add-grade-grade').value,
        year: document.getElementById('add-grade-year').value