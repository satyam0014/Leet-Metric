

document.addEventListener("DOMContentLoaded", function () {

    const searchbutton = document.getElementById("search-button");
    const usernameinput = document.getElementById("user-input");
    const statscontainer = document.querySelector(".stats-container");
    const easyprogresscircle = document.querySelector(".easy-progress");
    const midprogresscircle = document.querySelector(".mid-progress");
    const hardprogresscircle = document.querySelector(".hard-progress");
    const easylabel = document.getElementById("easy-label");
    const midlabel = document.getElementById("mid-label");
    const hardlabel = document.getElementById("hard-label");
    const cardstatscontainer = document.querySelector(".stats-card");
    const nodata = document.querySelector(".nodata");
    const progress = document.querySelector(".progress");
    const loading =document.getElementById("loading");
    const container = document.querySelector(".container");



    container.addEventListener("mousemove", (a) => {
       const rect = container.getBoundingClientRect(); // Get div position
    const x = ((a.clientX - rect.left) / rect.width) * 100;
    const y = ((a.clientY - rect.top) / rect.height) * 100;
    container.style.background = `radial-gradient(circle at ${x}% ${y}%, #000000ff, #00000070)`;

});

    // retrun true or false depends on regex 
    function validateUsername(username) {
        // Trim whitespace first
        if (username.trim() === "") {
            alert("Username should not be empty");
            return false;
        }

        // Regex to match valid LeetCode username or /u/username format
        const regex = /(?:u\/)?@?([A-Za-z0-9_-]+)/;
        const isMatching = regex.test(username);

        if (!isMatching) {
            alert("Invalid Username");
        }

        return isMatching;
    }

    function updateprogress(solved, total, label, circle) {
        const progressdegree = (solved / total) * 100;
        circle.style.setProperty("--progress-degree", `${progressdegree}%`);
        label.textContent = `${solved}/${total}`;


    }
    function displayuserdata(paseddata) {


        if (window.matchMedia("(max-width: 575px)").matches) {
        container.style.height = "90vh";
        
    }
        progress.style.display= "flex";
        nodata.style.display = "none";
        progress.style.display = "flex";
        cardstatscontainer.style.display = "flex";
        const totalques = paseddata.totalQuestions;
        const totaleasyques = paseddata.totalEasy;
        const totalmidques = paseddata.totalMedium;
        const totalhardques = paseddata.totalHard;


        const totalsolved = paseddata.totalSolved;
        const totaleasysolved = paseddata.easySolved;
        const totalmidsolved = paseddata.mediumSolved;
        const totalhardsolved = paseddata.hardSolved;


        const acceptancerate = paseddata.acceptanceRate;
        const rank = paseddata.ranking;


        updateprogress(totaleasysolved, totaleasyques, easylabel, easyprogresscircle);
        updateprogress(totalmidsolved, totalmidques, midlabel, midprogresscircle);
        updateprogress(totalhardsolved, totalhardques, hardlabel, hardprogresscircle);


        const carddata = [{ label: "Worlwide Rank", value: paseddata.ranking },
        { label: "Acceptance rate", value: `${paseddata.acceptanceRate}%`  },
        { label: "Contribution Point", value: paseddata.contributionPoints }];


        // console.log(carddata);
        cardstatscontainer.innerHTML = carddata.map(data => {
            return `
                <div class = card>
                <h2>${data.label}</h2>
                <p>${data.value}</p>
                </div>`
        }).join("");
    }

    async function fetchuserdetail(username) {
        const url = `https://leetcode-stats-api.herokuapp.com/${username}`
        try {


            searchbutton.textContent = "Searching...";
            searchbutton.disabled = true;
            searchbutton.style.backgroundColor  = "#1E1E1E";
            loading.style.display="block";
            progress.style.display = "none";
            cardstatscontainer.style.display = "none";

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("Unable to fetch the user details");


            }

            const paseddata = await response.json();
            // console.log("logging data", paseddata);

            if (!paseddata.totalQuestions) {
                container.style.removeProperty("height");
                nodata.style.display = "block";
                progress.style.display = "none";
                cardstatscontainer.style.display = "none";
                // statscontainer.innerHTML = `<p style="color:red;">No data founddddd</p>`;
                // cardstatscontainer.innerHTML = ""; // clear cards
                return; // stop execution
            }

            // ✅ If valid data, display
            displayuserdata(paseddata);


        }

        catch (error) {

            console.error("Error:", error); // log exact error in console
            nodata.style.display = "block";
            progress.style.display = "none";
            cardstatscontainer.style.display = "none";
            // statscontainer.innerHTML = `<p style="color:red;">No data found</p>`;
            // cardstatscontainer.innerHTML = "";
        }

        finally {
             loading.style.display="none";
            searchbutton.textContent = "Search";
            searchbutton.disabled = false;
            searchbutton.style.backgroundColor  = "#0077ff";
        }
    }


    searchbutton.addEventListener('click', function () {
        const username = usernameinput.value;
        // console.log("Logging username:", username);
        if (validateUsername(username)) {
            fetchuserdetail(username);
        }
    });



    usernameinput.addEventListener("keypress", function(e){
        console.log(e.key);
        if(e.key==="Enter"){
            e.preventDefault();
            searchbutton.click();
        }
    })

});
