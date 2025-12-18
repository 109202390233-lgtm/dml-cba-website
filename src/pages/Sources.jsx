import React from "react";
import PageHeader from "@/components/shared/PageHeader";
import { BookOpen } from "lucide-react";

export default function Sources() {
  const sources = [
    {
      category: "Digital Rights & Online Safety",
      items: [
        {
          name: "Webwise — Internet Safety for Young People (Ireland)",
          url: "https://www.webwise.ie",
        },
        {
          name: "ESafety Commission — Online Safety Guides (Australia)",
          url: "https://www.esafety.gov.au",
        },
        {
          name: "CyberSafeIreland — Cyber Safety Advice",
          url: "https://cybersafeireland.org",
        },
      ],
    },

    {
      category: "Data Protection & Privacy Laws",
      items: [
        {
          name: "General Data Protection Regulation (GDPR)",
          url: "https://gdpr.eu",
        },
        {
          name: "Irish Data Protection Commission",
          url: "https://www.dataprotection.ie",
        },
        {
          name: "COPPA — Children’s Online Privacy Protection Act",
          url: "https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa",
        },
      ],
    },

    {
      category: "Cyberbullying & Mental Health Support",
      items: [
        {
          name: "ISPCC Childline (Ireland)",
          url: "https://www.childline.ie",
        },
        {
          name: "Samaritans — Help & Support",
          url: "https://www.samaritans.org",
        },
        {
          name: "StopBullying.gov — US Government Anti-Bullying Resource",
          url: "https://www.stopbullying.gov",
        },
      ],
    },

    {
      category: "Copyright, Fair Use & Digital Literacy",
      items: [
        {
          name: "Creative Commons — Licensing & Image Use",
          url: "https://creativecommons.org/licenses",
        },
        {
          name: "European Union Intellectual Property Office",
          url: "https://euipo.europa.eu",
        },
        {
          name: "Google — How to Use Images Legally",
          url: "https://support.google.com/websearch/answer/29508",
        },
      ],
    },

    {
      category: "Extremism & Online Protection Authorities",
      items: [
        {
          name: "Europol — Internet Safety & Extremism",
          url: "https://www.europol.europa.eu",
        },
        {
          name: "UK National Crime Agency (NCA CEOP Safety Centre)",
          url: "https://www.ceop.police.uk/safety-centre",
        },
        {
          name: "UNICEF — Child Online Protection",
          url: "https://www.unicef.org/protection/child-online-protection",
        },
      ],
    },
  ];

  return (
    <div>
      <PageHeader
        icon={BookOpen}
        title="Sources of Information"
        subtitle="Reliable and verified sources used to build this website"
        gradient="from-blue-600 to-indigo-600"
      />

      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          {sources.map((section) => (
            <div key={section.category} className="bg-white border rounded-3xl p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                {section.category}
              </h2>

              <ul className="space-y-2">
                {section.items.map((item) => (
                  <li key={item.url}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 hover:text-indigo-800 underline"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
