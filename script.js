document.addEventListener('DOMContentLoaded', () => {
    const districtDropdown = document.getElementById('district-dropdown');
    const districtName = document.getElementById('district-name');
    const districtSummary = document.getElementById('district-summary');
    const districtHighlights = document.getElementById('district-highlights');
    const districtLinks = document.getElementById('district-links');
    const askButton = document.getElementById('ask-button');
    const questionInput = document.getElementById('question-input');

    const districts = {
        "nwfwmd": {
            name: "Northwest Florida Water Management District",
            summary: "The Northwest Florida Water Management District is one of five water management districts in Florida, created by the Water Resources Act of 1972. It is responsible for managing the water resources of the Florida panhandle, covering a 16-county region. Its mission is to protect and manage water resources in a sustainable manner for the benefit of both people and natural resources.",
            highlights: "The district's key responsibilities include flood protection, issuing permits for water use, environmental resources, and wells, managing district lands for recreation, and conducting water resource studies and planning. They also offer funding programs for various water-related projects.",
            links: '<a href="http://www.nwfwater.com/" target="_blank">Visit Website</a>',
            rules_link: 'https://www.flrules.org/gateway/ChapterHome.asp?Chapter=40A-1'
        },
        "srwmd": {
            name: "Suwannee River Water Management District",
            summary: "The Suwannee River Water Management District manages water and related natural resources in north-central Florida. Their work involves water quality and quantity monitoring, research, regulation, land acquisition and management, and flood protection.",
            highlights: "The district's core focus is on ensuring a sustainable water supply, improving water quality, protecting natural systems, and providing flood protection. They offer various services, including permitting, water data portals, and recreational opportunities on district lands.",
            links: '<a href="http://www.mysuwanneeriver.com/" target="_blank">Visit Website</a>',
            rules_link: 'https://www.flrules.org/gateway/ChapterHome.asp?Chapter=40B-1'
        },
        "sjrwmd": {
            name: "St. Johns River Water Management District",
            summary: "The St. Johns River Water Management District is responsible for managing water resources in all or part of 18 counties in northeast and east-central Florida. Their core missions are water supply, water quality, natural systems, and flood protection.",
            highlights: "The district engages in a variety of activities, including permitting, water conservation programs (like 'Water Less' and 'Florida Water Star'), land acquisition for recreation and conservation, and cost-share programs for water-saving projects. They also provide educational resources and real-time data on water levels and rainfall.",
            links: '<a href="http://www.sjrwmd.com/" target="_blank">Visit Website</a>',
            rules_link: 'https://www.flrules.org/gateway/ChapterHome.asp?Chapter=40C-1'
        },
        "swfwmd": {
            name: "Southwest Florida Water Management District",
            summary: "The Southwest Florida Water Management District is responsible for managing water resources for all or part of 16 counties in west-central Florida. Their mission is to protect water resources, minimize flood risks, and ensure the public’s water needs are met.",
            highlights: "The District's work is divided into four main areas: water supply, water quality, flood protection, and natural systems. They offer a wide range of programs and services, including ePermitting, water conservation initiatives, Florida-Friendly Landscaping™ resources, and extensive recreational opportunities on District lands. They also provide comprehensive data and maps related to water resources.",
            links: '<a href="http://www.swfwmd.state.fl.us/" target="_blank">Visit Website</a>',
            rules_link: 'https://www.flrules.org/gateway/ChapterHome.asp?Chapter=40D-0'
        },
        "sfwmd": {
            name: "South Florida Water Management District",
            summary: "The South Florida Water Management District is the oldest and largest of the state's five water management districts. It manages water resources in a 16-county region that stretches from Orlando to the Florida Keys, serving a population of 9 million people.",
            highlights: "The District's responsibilities include flood control, water supply planning, water quality improvement, and ecosystem restoration, with a major focus on the Everglades. They also manage the Python Elimination Program. They provide real-time data, permits, and recreational information.",
            links: '<a href="httpshttps://www.sfwmd.gov/" target="_blank">Visit Website</a>',
            rules_link: 'https://www.flrules.org/gateway/ChapterHome.asp?Chapter=40E-0'
        }
    };

    // Populate dropdown
    for (const key in districts) {
        const option = document.createElement('option');
        option.value = key;
        option.textContent = districts[key].name;
        districtDropdown.appendChild(option);
    }

    districtDropdown.addEventListener('change', (event) => {
        const selectedDistrictKey = event.target.value;
        if (selectedDistrictKey) {
            const district = districts[selectedDistrictKey];
            districtName.textContent = district.name;
            districtSummary.innerHTML = `<h3>Summary</h3><p>${district.summary}</p>`;
            districtHighlights.innerHTML = `<h3>Highlights</h3><p>${district.highlights}</p>`;
            districtLinks.innerHTML = `<h3>Links</h3>${district.links}`;
        } else {
            districtName.textContent = '';
            districtSummary.innerHTML = '';
            districtHighlights.innerHTML = '';
            districtLinks.innerHTML = '';
        }
    });

    askButton.addEventListener('click', () => {
        const selectedDistrictKey = districtDropdown.value;
        const question = questionInput.value;
        if (selectedDistrictKey && question) {
            const district = districts[selectedDistrictKey];
            const searchUrl = district.rules_link;
            // This is a simple implementation. A more advanced one could use a search query parameter.
            window.open(searchUrl, '_blank');
        } else {
            alert('Please select a district and enter a question.');
        }
    });
});
