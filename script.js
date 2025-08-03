
const roles = {
  sdr: {
    title: "💼 Sales Development Representative (SDR)",
    overview: "SDRs are responsible for outbound prospecting and setting meetings for Account Executives.",
    salary: ["Base: $55,000", "OTE: $75,000", "Top Performers: $100,000+"],
    breakin: "No degree required. Focus on cold outreach, LinkedIn, and being coachable.",
    outreach: [
      "Email: Hi [Name], I admire your work at [Company]. I'm exploring tech sales and would love to connect.",
      "Phone: Hey [Name], I’ll be quick — I’m breaking into SaaS sales. Got 2 mins?"
    ],
    companies: ["Salesforce", "Gong", "Outreach", "HubSpot", "Oracle"],
    internships: "Explore Oracle Sales Academy, LinkedIn BDR Internships, and reach out to recruiters on LinkedIn."
  },
  bdr: {
    title: "📈 Business Development Representative (BDR)",
    overview: "BDRs focus on identifying and qualifying inbound/outbound leads for closing teams.",
    salary: ["Base: $50,000", "OTE: $70,000", "Top Performers: $90,000+"],
    breakin: "Highlight adaptability, market research skills, and messaging cadence experience.",
    outreach: [
      "Email: Reaching out to learn how you built your sales path at [Company]. Can we connect?",
      "Phone: I’m early in my tech career — curious how you broke into BDR work!"
    ],
    companies: ["ZoomInfo", "Salesloft", "Seismic", "Drift", "Workday"],
    internships: "Check company career pages. Network hard — BDR intern roles are rare and competitive."
  }
};

function loadRole(key) {
  const role = roles[key];
  if (!role) return;
  const container = document.getElementById('roleContent');
  container.innerHTML = `
    <h2>${role.title}</h2>
    <p><strong>Overview:</strong> ${role.overview}</p>
    <p><strong>Median Earnings:</strong></p>
    <ul>${role.salary.map(s => `<li>${s}</li>`).join('')}</ul>
    <p><strong>How to Break In:</strong> ${role.breakin}</p>
    <p><strong>Cold Outreach Templates:</strong></p>
    <ul>${role.outreach.map(o => `<li>${o}</li>`).join('')}</ul>
    <p><strong>Top Companies Hiring:</strong></p>
    <ul>${role.companies.map(c => `<li>${c}</li>`).join('')}</ul>
    <p><strong>Internship Advice:</strong> ${role.internships}</p>
  `;
}
