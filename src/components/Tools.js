import React from "react";
// Every brand mark comes from Simple Icons, which ships each brand's official
// SVG, so the logos stay current. Three entries have no mark in the library
// and take a neutral glyph rather than someone else's logo: UChat, Playwright,
// and LLMs, which covers several brands at once and has no mark of its own.
import {
  SiWix, SiMake, SiNotion, SiClaudecode, SiPython, SiReact, SiHtml5, SiCss,
  SiJavascript, SiGit, SiGithub, SiFigma } from "react-icons/si";
import { BsChatDots, BsStars, BsUiChecks } from "react-icons/bs";
import { FaDatabase } from "react-icons/fa";

// Name and line are both visible text: nothing is left to a hover tooltip,
// which keyboard, touch and screen reader users never get. The icon is
// decoration. A tool without a line shows its name only.
const groups = [
  {
    heading: 'LowCode',
    tools: [
      { Icon: SiWix, name: 'Wix Studio' },
      { Icon: SiMake, name: 'Make' },
      { Icon: BsChatDots, name: 'UChat' },
      { Icon: SiNotion, name: 'Notion' }
    ]
  },
  {
    heading: 'AI',
    tools: [
      { Icon: SiClaudecode, name: 'Claude Code' },
      { Icon: BsStars, name: 'LLMs' },
      { Icon: SiPython, name: 'Python' },
      { Icon: BsUiChecks, name: 'Playwright' }
    ]
  },
  {
    heading: 'Web',
    tools: [
      { Icon: SiReact, name: 'React' },
      { Icon: SiHtml5, name: 'HTML' },
      { Icon: SiCss, name: 'CSS' },
      { Icon: SiJavascript, name: 'JavaScript' }
    ]
  },
  {
    heading: 'Tools',
    tools: [
      { Icon: SiGit, name: 'Git' },
      { Icon: SiGithub, name: 'GitHub' },
      { Icon: SiFigma, name: 'Figma' },
      { Icon: FaDatabase, name: 'SQL' }
    ]
  }
];

const Tools = () => {
  return (
    <section className="tools">
      <h2>Stack</h2>
      <div className="tools-grid">
        {groups.map((group) => (
          <div key={group.heading} className="tools-column">
            <h3>{group.heading}</h3>
            {/* role="list" because list-style: none makes Safari stop announcing
                a <ul> as a list. */}
            <ul className="tool-list" role="list">
              {group.tools.map(({ Icon, name, line }) => (
                <li key={name} className="tool-item">
                  <Icon aria-hidden="true" focusable="false" />
                  <div>
                    <span className="tool-name">{name}</span>
                    {line && <p className="tool-line">{line}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Tools;
