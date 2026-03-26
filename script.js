function assessRisk() {

    const daysRaw   = document.getElementById("days").value.trim();
    const days      = parseInt(daysRaw);
    const usage     = document.getElementById("usage").value;
    const complaint = document.getElementById("complaint").value;
    const stage     = document.getElementById("stage").value;

    if (daysRaw === "" || isNaN(days) || days < 0 || !usage || !complaint || !stage) {
        alert("Please fill in all required fields before assessing risk.");
        return;
    }

    // ENGAGEMENT SCORE
    let engScore = 0;
    if (days >= 15)     engScore = 2;
    else if (days >= 6) engScore = 1;
    else                engScore = 0;

    // USAGE SCORE
    let usageScore = 0;
    if      (usage === "low")    usageScore = 2;
    else if (usage === "medium") usageScore = 1;
    else                         usageScore = 0;

    // COMPLAINT SCORE
    const complaintScore = (complaint === "yes") ? 3 : 0;

    // STAGE ADJUSTMENT
    // Onboarding     → +1 (active setup, highest sensitivity)
    // Adoption       →  0 (neutral baseline)
    // Value Real.    → -1 (thriving, higher risk tolerance)
    // Mature         → +1 (renewal pressure, higher expectations)
    let stageAdj = 0;
    if      (stage === "onboarding") stageAdj = +1;
    else if (stage === "adoption")   stageAdj =  0;
    else if (stage === "value")      stageAdj = -1;
    else if (stage === "mature")     stageAdj = +1;

    // TOTAL SCORE — floored at 0
    const totalScore = Math.max(0, engScore + usageScore + complaintScore + stageAdj);

    // RISK CLASSIFICATION
    let riskLevel, riskColor;
    if      (totalScore <= 1) { riskLevel = "Low Risk";    riskColor = "green"; }
    else if (totalScore <= 3) { riskLevel = "Medium Risk"; riskColor = "amber"; }
    else                      { riskLevel = "High Risk";   riskColor = "red";   }

    // STAGE LABEL
    const stageLabel = {
        onboarding: "Onboarding",
        adoption:   "Adoption",
        value:      "Value Realization",
        mature:     "Mature"
    }[stage];

    // PRIMARY DRIVER
    let riskDriver;
    if (complaintScore > 0) {
        riskDriver = "Complaint Risk";
    } else if (engScore >= usageScore && engScore > 0) {
        riskDriver = "Engagement Risk";
    } else if (usageScore > 0) {
        riskDriver = "Usage Risk";
    } else {
        riskDriver = "No Significant Risk";
    }

    // STAGE-AWARE RATIONALE
    let riskReason;

    if (complaintScore > 0) {
        riskReason = "Active complaint logged. This is an immediate escalation signal that overrides all other engagement data. Customer satisfaction is at risk.";

    } else if (stage === "onboarding") {
        if (riskLevel === "Low Risk")
            riskReason = `Customer is engaging during active setup (${days} day${days !== 1 ? "s" : ""} since last interaction) with ${usage} product usage. Early onboarding signals are healthy. Focus on guiding toward first value milestone.`;
        else if (riskLevel === "Medium Risk")
            riskReason = `Customer showing slow activation during Onboarding — ${days} days since last interaction with ${usage} usage. At risk of not reaching their first value milestone on time. Structured CSM intervention needed.`;
        else
            riskReason = `Critical: Customer has gone ${days} days without interaction during Onboarding with ${usage} product usage. Onboarding is stalled. Time-to-Value is at risk. Immediate hands-on CSM intervention required to prevent early churn.`;

    } else if (stage === "adoption") {
        if (riskLevel === "Low Risk")
            riskReason = `Customer is actively engaged (${days} day${days !== 1 ? "s" : ""} since last interaction) with ${usage} product usage. Habit formation is on track. Continue reinforcing value to deepen adoption.`;
        else if (riskLevel === "Medium Risk")
            riskReason = `Engagement or usage signals are softening — ${days} days since last interaction with ${usage} usage. Possible adoption barriers present. Proactive CSM touchpoint needed before disengagement deepens.`;
        else
            riskReason = `Significant disengagement detected — ${days} days of no interaction combined with ${usage} usage. Customer habit likely broken. Root cause unknown. Immediate re-engagement with the customer required.`;

    } else if (stage === "value") {
        if (riskLevel === "Low Risk")
            riskReason = `Customer is engaged and realizing value (${days} day${days !== 1 ? "s" : ""} since last interaction, ${usage} usage). Healthy signal at this stage. Consider proposing expansion or deeper success review.`;
        else if (riskLevel === "Medium Risk")
            riskReason = `Possible ROI plateau — ${days} days since last interaction with ${usage} usage. Customer may not be actively tracking success metrics. A success review with the customer is recommended before this becomes a retention risk.`;
        else
            riskReason = `Value delivery is at risk — ${days} days of disengagement combined with ${usage} usage at Value Realization stage. Expansion opportunity in danger. Immediate success plan review with the customer needed.`;

    } else if (stage === "mature") {
        if (riskLevel === "Low Risk")
            riskReason = `Account is stable — ${days} day${days !== 1 ? "s" : ""} since last interaction with ${usage} usage. Renewal appears healthy. Begin proactive renewal and expansion conversation planning.`;
        else if (riskLevel === "Medium Risk")
            riskReason = `Early renewal warning signals present — ${days} days since last interaction with ${usage} usage. At this stage, disengagement can directly impact renewal likelihood. Proactive intervention with the customer recommended.`;
        else
            riskReason = `Renewal is at risk — ${days} days of disengagement with ${usage} usage in a Mature account. This requires immediate escalation. Executive involvement and a QBR should be initiated without delay.`;
    }

    // STAGE-AWARE ACTION + TIMELINE
    let action, timeline;

    if (complaintScore > 0) {
        action = "Immediate outreach required. Acknowledge the complaint with the customer, assign an internal resolution owner, and set a resolution timeline within 24 hours.";
        timeline = [
            "Day 1: Call the customer directly — acknowledge complaint and assign internal resolution owner",
            "Day 2: Internal escalation if unresolved; share action plan with the customer",
            "Day 3: Follow-up call with the customer to confirm progress",
            "Day 5: Resolution confirmation and customer satisfaction check",
            "Day 7: Executive check-in internally; document outcome in CRM"
        ];

    } else if (stage === "onboarding") {
        if (riskLevel === "Low Risk") {
            action = "Maintain activation cadence. Keep the customer engaged with structured onboarding touchpoints and guide them toward their first value milestone.";
            timeline = [
                "Day 1: Send the customer a personalised onboarding progress update",
                "Day 3: Check in with the customer on setup progress — identify any blockers",
                "Day 5: Share a quick-win use case relevant to the customer's goals",
                "Day 7: Confirm first value milestone target with the customer; log status in CRM"
            ];
        } else if (riskLevel === "Medium Risk") {
            action = "Initiate a structured enablement touchpoint with the customer. Identify what is slowing activation and provide direct guidance to accelerate time-to-value.";
            timeline = [
                "Day 1: Reach out to the customer directly — check on setup progress and blockers",
                "Day 2: Schedule a guided onboarding call with the customer to unblock activation",
                "Day 4: Share targeted resources or walkthrough relevant to their use case",
                "Day 6: Follow up with the customer to confirm activation progress",
                "Day 7: Flag internally if no progress; escalate to CSM lead if needed"
            ];
        } else {
            action = "Immediate hands-on CSM intervention required. Stalled onboarding is the highest churn risk in SaaS. Contact the customer today.";
            timeline = [
                "Day 1: Call the customer immediately — understand blockers and re-establish contact",
                "Day 2: Internal escalation — notify CSM lead of stalled onboarding",
                "Day 3: Conduct a live onboarding session with the customer to restart activation",
                "Day 5: Confirm progress with the customer; revise onboarding plan if needed",
                "Day 7: Executive review internally; assess churn risk and agree on recovery plan"
            ];
        }

    } else if (stage === "adoption") {
        if (riskLevel === "Low Risk") {
            action = "Continue engagement rhythm with the customer. Reinforce value through relevant touchpoints and monitor for any early signals of disengagement.";
            timeline = [
                "Day 1: Send the customer a value-add touchpoint (case study or product update)",
                "Day 3: Review usage data internally; note any drop from baseline",
                "Day 5: Brief async check-in with the customer (email or Slack)",
                "Day 7: Log health status in CRM; schedule next customer touchpoint"
            ];
        } else if (riskLevel === "Medium Risk") {
            action = "Proactive barrier identification. Reach out to the customer to understand what is blocking deeper adoption and share relevant resources.";
            timeline = [
                "Day 1: Send the customer a personalised check-in message (email or in-app)",
                "Day 3: Share a feature tip or use-case resource relevant to the customer's profile",
                "Day 5: Schedule a brief 20-minute success call with the customer",
                "Day 7: Review engagement data internally; flag for escalation if no improvement"
            ];
        } else {
            action = "Immediate re-engagement required. Contact the customer to diagnose root cause of disengagement and present a recovery plan.";
            timeline = [
                "Day 1: Call the customer directly — re-establish contact and diagnose disengagement",
                "Day 2: Send personalised re-engagement resources to the customer",
                "Day 3: Internal escalation — notify CSM lead if customer is unresponsive",
                "Day 5: Present a tailored success plan to the customer",
                "Day 7: Confirm next steps with the customer; update health score in CRM"
            ];
        }

    } else if (stage === "value") {
        if (riskLevel === "Low Risk") {
            action = "Reinforce ROI with the customer and explore expansion opportunities. This is the right moment for a success review conversation.";
            timeline = [
                "Day 1: Share a success milestone summary with the customer",
                "Day 3: Propose a success review or expansion conversation with the customer",
                "Day 5: Internal review — identify upsell or cross-sell opportunities",
                "Day 7: Log expansion signals in CRM; schedule next customer touchpoint"
            ];
        } else if (riskLevel === "Medium Risk") {
            action = "Initiate a success metrics review with the customer. Ensure ROI is being tracked and communicated before this becomes a retention risk.";
            timeline = [
                "Day 1: Reach out to the customer — propose a success metrics review call",
                "Day 3: Prepare ROI summary internally before the customer call",
                "Day 5: Conduct success review call with the customer",
                "Day 7: Share outcomes with the customer; log findings in CRM"
            ];
        } else {
            action = "Immediate success plan review required with the customer. Value delivery is at risk and expansion opportunity may be lost.";
            timeline = [
                "Day 1: Call the customer immediately — understand current satisfaction and blockers",
                "Day 2: Internal escalation — notify CSM lead and account owner",
                "Day 3: Present a revised success plan to the customer",
                "Day 5: Executive involvement if customer remains unresponsive",
                "Day 7: Formal account review internally; assess renewal and expansion risk"
            ];
        }

    } else if (stage === "mature") {
        if (riskLevel === "Low Risk") {
            action = "Begin proactive renewal and expansion planning with the customer. Account is healthy — this is the right time to deepen the relationship.";
            timeline = [
                "Day 1: Send the customer a value summary and renewal timeline reminder",
                "Day 3: Internal prep — review expansion opportunities and renewal terms",
                "Day 5: Schedule a QBR or executive business review with the customer",
                "Day 7: Confirm renewal intent with the customer; log in CRM"
            ];
        } else if (riskLevel === "Medium Risk") {
            action = "Early renewal intervention needed. Engage the customer proactively to address dissatisfaction before it impacts renewal decision.";
            timeline = [
                "Day 1: Reach out to the customer — schedule a success plan review call",
                "Day 3: Conduct success plan review call with the customer",
                "Day 5: Internal escalation — notify account owner and CSM lead",
                "Day 7: Present renewal proposal with added value to the customer; log in CRM"
            ];
        } else {
            action = "Renewal is at risk. Immediate executive escalation and QBR required. Do not delay customer outreach.";
            timeline = [
                "Day 1: Call the customer immediately — acknowledge risk and assign executive sponsor",
                "Day 2: Internal war room — CSM lead, account owner, and executive review",
                "Day 3: Conduct emergency QBR with the customer",
                "Day 5: Present retention offer or revised success plan to the customer",
                "Day 7: Confirm renewal path with the customer; document all outcomes in CRM"
            ];
        }
    }

    // RENDER
    const riskWrap = document.getElementById("riskLevelWrap");
    riskWrap.className = "output-value";
    riskWrap.innerHTML = `<span class="risk-badge ${riskColor}"><span class="risk-dot"></span>${riskLevel}</span>`;

    // Warning banner
    const warnWrap = document.getElementById("warnBannerWrap");
    if (days >= 30 && complaintScore === 0) {
        document.getElementById("warnBannerText").textContent =
            `Engagement Alert: ${days} days of no interaction detected. Even if the overall risk score is ${riskLevel}, prolonged silence at any stage warrants a direct touchpoint with the customer. Review engagement immediately.`;
        warnWrap.style.display = "block";
    } else {
        warnWrap.style.display = "none";
    }

    // Score Breakdown
    const stageSign = stageAdj > 0 ? `+${stageAdj}` : `${stageAdj}`;
    document.getElementById("scoreBreakdown").innerHTML = `
        <div class="score-row"><span class="score-label">Engagement (${days} days)</span><span class="score-val">+${engScore}</span></div>
        <div class="score-row"><span class="score-label">Usage (${usage.charAt(0).toUpperCase() + usage.slice(1)})</span><span class="score-val">+${usageScore}</span></div>
        <div class="score-row"><span class="score-label">Complaint</span><span class="score-val">+${complaintScore}</span></div>
        <div class="score-row"><span class="score-label">Stage Adjustment (${stageLabel})</span><span class="score-val">${stageSign}</span></div>
        <div class="score-row score-total"><span class="score-label">Total Score</span><span class="score-val">${totalScore}</span></div>
    `;
    document.getElementById("scoreBreakdownRow").style.display = "block";

    document.getElementById("riskDriver").className   = "output-value";
    document.getElementById("riskDriver").textContent = riskDriver;

    document.getElementById("riskReason").className   = "output-value";
    document.getElementById("riskReason").textContent = riskReason;

    document.getElementById("action").className   = "output-value";
    document.getElementById("action").textContent = action;

    const tlWrap = document.getElementById("timelineWrap");
    tlWrap.className = "output-value";
    const ul = document.createElement("ul");
    ul.className = "timeline-list";
    timeline.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        ul.appendChild(li);
    });
    tlWrap.innerHTML = "";
    tlWrap.appendChild(ul);
}

function resetForm() {
    document.getElementById("days").value      = "";
    document.getElementById("usage").value     = "";
    document.getElementById("complaint").value = "";
    document.getElementById("stage").value     = "";

    document.getElementById("riskLevelWrap").className  = "output-value empty";
    document.getElementById("riskLevelWrap").innerHTML  = "—";
    document.getElementById("warnBannerWrap").style.display = "none";
    document.getElementById("riskDriver").className     = "output-value empty";
    document.getElementById("riskDriver").textContent   = "—";
    document.getElementById("riskReason").className     = "output-value empty";
    document.getElementById("riskReason").textContent   = "—";
    document.getElementById("action").className         = "output-value empty";
    document.getElementById("action").textContent       = "—";
    document.getElementById("timelineWrap").className   = "output-value empty";
    document.getElementById("timelineWrap").innerHTML   = "—";
    document.getElementById("scoreBreakdownRow").style.display = "none";
}