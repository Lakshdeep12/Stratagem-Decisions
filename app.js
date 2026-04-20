const MOCK_SIMULATION_DATA = {
    "meta_analysis": "The initial prompt focuses heavily on technical architecture without validating underlying demand. \n\n<strong style='color:var(--accent-blue)'>Reframing:</strong> How can we validate enterprise demand for an AI Strategy tool without over-investing in brittle, real-time infrastructure?",
    "decision_graph": {
      "sub_decisions": ["Tech Stack Selection", "UX Friction Level", "Target Audience V1"],
      "dependencies": ["Budget → Tech Stack", "Tech Stack → Execution Latency", "Execution Latency → UX Friction Level"],
      "critical_variables": ["API Cost Rate", "Enterprise Competence Trust Metric"]
    },
    "context": {
      "inferred": ["Tight operational runway", "SOC2 compliance implicitly required by enterprise client targets"],
      "external_forces": ["AI Hype Market (Peak inflation expectations)", "Executive decision fatigue", "Macro-economic software spend tightening"]
    },
    "agents": {
      "risk_analyst": {
        "role": "Risk Analyst", "personality": "Uncertainty Minimizer", 
        "key_insights": "The proposed architecture introduces extreme token bleed. WebSockets are inherently brittle for this scale.", 
        "risks": ["Runaway API costs", "Liability from severe hallucination"], 
        "assumptions": "Assumes users will execute real-time AI output blindly.", "confidence": 95
      },
      "optimist": {
        "role": "Optimist", "personality": "Opportunity Maximizer", 
        "key_insights": "A real-time 'live debate' creates a viral, magical UX. This establishes a blue-ocean platform.", 
        "risks": ["High-ticket B2B upsell potential", "Viral LinkedIn sharing cycle"], 
        "assumptions": "Assumes visual flair equals user retention and paid conversion.", "confidence": 85
      },
      "psychologist": {
        "role": "Psychologist", "personality": "Behavior Interpreter", 
        "key_insights": "A highly automated system creates 'Learned Helplessness'. Users must be forced to slow down and parse.", 
        "risks": ["Anthropomorphic over-trust", "Cognitive bypass"], 
        "assumptions": "Assumes executives want a thought-partner, not an infallible oracle.", "confidence": 90
      },
      "data_analyst": {
        "role": "Data Analyst", "personality": "Logical Validator", 
        "key_insights": "Microservices for simple API-bound tasks causes unnecessary database locking and overhead.", 
        "risks": ["V1 metrics will be statistical noise without massive n-count", "Data privacy leaks"], 
        "assumptions": "Assumes input data will be highly unstructured text strings.", "confidence": 88
      },
      "devils_advocate": {
        "role": "Devil's Advocate", "personality": "Adversarial Disruptor", 
        "key_insights": "You are building rocket ships for a problem that might just need a bicycle. MVP is vastly over-engineered.", 
        "risks": ["Building a product no one actually wants to use daily", "Burning cash on Kubernetes clusters"], 
        "assumptions": "Assumes the core value proposition is inherently flawed until proven otherwise.", "confidence": 99
      },
      "strategist": {
        "role": "Strategist", "personality": "Long-term Planner", 
        "key_insights": "Winning the category requires building a moat. A slow, friction-heavy UX is a better moat than a fast wrapper because it establishes a proprietary behavioral pattern.", 
        "risks": ["Category creation dominance", "Immediate revenue loss due to high barrier to entry"], 
        "assumptions": "Assumes users will tolerate interface friction for perceived exclusivity and value.", "confidence": 85
      },
      "systems_thinker": {
         "role": "Systems Thinker", "personality": "Interdependency Mapper", 
         "key_insights": "Tech stack is tightly coupled to behavioral outcome. If tech is fast, behavior is reckless. If tech is monolithic and slow, behavior is deliberate.", 
         "risks": ["Latency causes structural server timeout", "Friction allows asynchronous processing scaling"], 
         "assumptions": "Assumes system latency is perceived identically across tech vs non-tech personas.", "confidence": 92
      }
    },
    "debate": [
      { "challenger": "Strategist", "target": "Optimist", "argument": "[Game Theory: Competing Incentives] Viral UX (Optimist) destroys the Long-term Brand Moat (Strategist). If we optimize for fast virality, we become a commodity wrapper." },
      { "challenger": "Devil's Advocate", "target": "Strategist", "argument": "Brand Moats don't pay server bills. If you build a slow, high-friction tool, users will bounce before they ever experience value." },
      { "challenger": "Systems Thinker", "target": "Devil's Advocate", "argument": "[Equilibrium Identified] Interdependency: We can decouple the UI response from the backend. We stream words slowly artificially. This satisfies the Optimist's 'live feel' while satisfying the Psychologist's 'friction requirements'." }
    ],
    "analysis": {
      "counterfactuals": [
        "Inversion: What if users WANT extreme hallucinations? -> Constraining AI entirely might ruin the brainstorming ideation value.",
        "Inversion: What if friction causes 100% bounce rate? -> We fail to capture any usage data."
      ],
      "causal_map": [
        "Microservices Core → High Concurrency Node Loop → API Token Bleed → Developer Bankruptcy",
        "Slow Friction UI → Mindful Engagement → High Perceived App Safety → True Enterprise Adoption"
      ],
      "tradeoffs": [
        "Gained: Immediate operational runway safety | Sacrificed: True real-time 'magical' multi-agent synchronicity.",
        "Gained: High brand trust and perceived exclusivity | Sacrificed: Daily Active User (DAU) pure volume."
      ],
      "uncertainty": "Knowns: Development constraints. Unknowns: Enterprise tolerance for friction. Unknown-unknowns: Competitor LLM model drops.",
      "sensitivity": [
        "Variable: 'API Price per 1M tokens' -> High impact on viability.",
        "Variable: 'User Bounce Rate at Friction Gate' -> Critical impact on success."
      ]
    },
    "scenarios": {
      "best": "Perfect adoption; users praise the thoughtful UI and slow evaluation, validating the high-ticket price.",
      "worst": "Users reject the 'clunky' UI thinking it is a broken product. Bounce rate effectively 100%.",
      "base": "Moderate adoption; slow but steady enterprise pilot usage providing enough telemetry to iterate.",
      "black_swan": "A major LLM provider goes down permanently, completely breaking the underlying engine without fallback."
    },
    "optimization": {
      "optimal_choice": "Execute the Monolithic Progressive UI with Artificial Friction Gates.",
      "alternatives": ["No-code MVP using Typeform", "Fully Scalable Kubernetes Architecture"]
    },
    "impact": {
      "short_term": "Launch localized platform within 4 weeks with near-zero operating costs.",
      "second_order": "Users associate this specific brand with 'safe, deliberate AI' rather than 'fast, hallucinating AI'.",
      "long_term": "System requires massive technical rewrite when attempting to add collaborative multi-player team features."
    },
    "stress_test": [
      "Resource Collapse Simulation: Survives. Monolithic architecture is incredibly cheap.",
      "Time Pressure Event: Flourishes. Monolithic stack is fast to prototype and deploy.",
      "Human Error: Fails completely if users learn to blindly click past the friction gate without reading."
    ],
    "critique": [
      "The underlying assumption that 'slow equals safe' is unproven in this specific market sector.",
      "We are lacking hard metrics on exact executive bounce rates for staged-disclosure forms."
    ],
    "bias_ethics": {
      "biases": ["Status Quo Bias: Wanting to stick to familiar monoliths.", "Projection Bias: Assuming enterprise users want what we as developers want."],
      "ethical_risks": ["UX Manipulation: Creating a false sense of security. The AI is still just guessing, but we are dressing it up in a 'safe' UI. This borders on deceptive."],
      "corrections": ["Mandatory insertion of explicit legal disclaimers stating the AI is fallible despite the rigorous UI layout."]
    },
    "final_refined_decision": "Execute a Monolithic MVP with mandatory, tracked Friction Gates. Introduce explicit legal disclaimers to mitigate the 'false sense of security' ethical risk derived in Phase 11.",
    "learning": [
      "PATTERN: Whenever Technical Complexity conflicts with System Safety, constrain Complexity immediately.",
      "PATTERN: UI Friction can mask severe technical limitations while simultaneously acting as a premium feature."
    ]
  };
  
const colorMap = {
    "risk_analyst": "var(--expert-risk)",
    "optimist": "var(--expert-opt)",
    "psychologist": "var(--expert-psych)",
    "data_analyst": "var(--expert-data)",
    "devils_advocate": "#ef4444",
    "strategist": "#10b981", 
    "systems_thinker": "#f59e0b"
};

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('decision-form');
    const simulateBtn = document.getElementById('simulate-btn');
    const loadingOverlay = document.getElementById('loading-overlay');
    const resultsContainer = document.getElementById('results-container');
    const resetBtn = document.getElementById('reset-btn');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        simulateBtn.classList.add('hidden');
        loadingOverlay.classList.remove('hidden');
        
        const loadingText = document.getElementById('loading-text');
        
        // Simulating the 14-Phase Deep Execution Flow
        let phase = 0;
        const totalPhases = 14;

        const loopExecution = () => {
            if (phase >= totalPhases) {
                loadingText.textContent = "Pipeline Execution Complete. Optimization Reached.";
                setTimeout(() => {
                    loadingOverlay.classList.add('hidden');
                    resultsContainer.classList.remove('hidden');
                    
                    renderSimulation(MOCK_SIMULATION_DATA);
                    resultsContainer.scrollIntoView({ behavior: 'smooth' });
                }, 800);
                return;
            }

            const loaderMsgs = [
                "Phase 0: Meta-Cognition Init...",
                "Phase 1: Semantic Decomposition...",
                "Phase 2: Context Expansion Engine...",
                "Phase 3: Instantiating 7-Agent Matrix...",
                "Phase 4: Multi-Agent Game Theory Simulation...",
                "Phase 5: Calculating Counterfactual Trade-offs...",
                "Phase 6: Black Swan Scenario Testing...",
                "Phase 7: Decision Optimization Engine...",
                "Phase 8: Forecasting 2nd-Order Impact...",
                "Phase 9: Adversarial Stress Test...",
                "Phase 10: Self-Critique & Failure Mapping...",
                "Phase 11: Bias & Ethics Evaluation...",
                "Phase 12: Recursive Loop Initiated...",
                "Phase 13: Extracting Generalization Memory..."
            ];

            loadingText.textContent = loaderMsgs[phase];
            setTimeout(() => {
                phase++;
                loopExecution();
            }, 300); // Fast cascade for effect
        };

        loopExecution();
    });

    resetBtn.addEventListener('click', () => {
        resultsContainer.classList.add('hidden');
        simulateBtn.classList.remove('hidden');
        form.reset();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.getElementById('fb-success')?.addEventListener('click', () => saveDecisionFeedback('Succeeded'));
    document.getElementById('fb-failure')?.addEventListener('click', () => saveDecisionFeedback('Failed'));

    renderHistory();
});

function saveDecisionFeedback(outcomeStatus) {
    const history = JSON.parse(localStorage.getItem('stratagem_history') || '[]');
    history.push({
        date: new Date().toISOString().split('T')[0],
        inputs: { problem: document.getElementById('decision-problem').value },
        outcome: document.getElementById('final-decision').textContent,
        feedback: outcomeStatus
    });
    localStorage.setItem('stratagem_history', JSON.stringify(history));
    alert("Phase 13 Complete: Memory Pattern Logged.");
    renderHistory();
}

function renderHistory() {
    const history = JSON.parse(localStorage.getItem('stratagem_history') || '[]');
    const container = document.getElementById('history-container');
    if(!container) return;
    
    if(history.length === 0) {
        container.innerHTML = '<span style="color:var(--text-secondary)">No past patterns logged.</span>';
        return;
    }
    
    container.innerHTML = history.reverse().map(h => `
        <div style="border-left: 2px solid var(--border-color); padding-left: 1rem;">
            <div style="font-size: 0.75rem; color: var(--text-secondary);">${h.date} | Log: <strong style="color: ${h.feedback === 'Succeeded' ? 'var(--expert-opt)' : 'var(--expert-risk)'}">${h.feedback}</strong></div>
            <div style="margin: 0.5rem 0; font-size: 0.8rem;"><strong>Input:</strong> ${h.inputs.problem}</div>
        </div>
    `).join('');
}

function renderSimulation(data) {
    // Phases 0 & 1
    document.getElementById('meta-analysis').innerHTML = data.meta_analysis;
    document.getElementById('graph-sub').textContent = data.decision_graph.sub_decisions.join(' | ');
    document.getElementById('graph-dep').textContent = data.decision_graph.dependencies.join(' | ');
    document.getElementById('graph-vars').textContent = data.decision_graph.critical_variables.join(' | ');

    // Phase 2
    document.getElementById('context-forces').innerHTML = `
        <li><strong>Inferred:</strong> ${data.context.inferred.join(', ')}</li>
        <li><strong>External Forces:</strong> ${data.context.external_forces.join(', ')}</li>
    `;

    // Phase 3: 7 Agents
    const eGrid = document.getElementById('experts-grid');
    eGrid.innerHTML = Object.keys(data.agents).map(key => {
        const a = data.agents[key];
        const c = colorMap[key];
        return `
        <div class="expert-card" style="border-top-color: ${c}; padding: 1rem; border-radius: 4px; background: rgba(0,0,0,0.3);">
            <div style="color: ${c}; font-size: 0.8rem; text-transform: uppercase;"><strong>${a.role}</strong></div>
            <div style="font-size: 0.7rem; color: var(--text-secondary); margin-bottom: 0.5rem;">[${a.personality}]</div>
            <p style="font-size: 0.8rem; margin-bottom: 0.5rem;">${a.key_insights}</p>
            <div style="font-size: 0.75rem; opacity: 0.8; margin-bottom: 0.5rem;">
                <em>Notes:</em> ${a.risks.join(', ')}
            </div>
            <div style="font-size: 0.75rem; color: var(--text-secondary);">
                <em>Assumptions:</em> ${a.assumptions}
            </div>
        </div>`;
    }).join('');

    // Phase 4: Debate
    const dbGrid = document.getElementById('debate-timeline');
    dbGrid.innerHTML = data.debate.map(d => `
        <div class="debate-turn" style="opacity:1; transform:none;">
            <div class="turn-header" style="color: ${colorMap[d.challenger.toLowerCase().replace(' ', '_')] || 'var(--text-secondary)'}">${d.challenger} → ${d.target}</div>
            <div class="turn-arg">"${d.argument}"</div>
        </div>
    `).join('');

    // Phase 5: Advanced Reasoning Stack
    document.getElementById('adv-causal').innerHTML = data.analysis.causal_map.map(c => `<li>${c}</li>`).join('');
    document.getElementById('adv-counter').innerHTML = data.analysis.counterfactuals.map(c => `<li>${c}</li>`).join('');
    document.getElementById('adv-trade').innerHTML = data.analysis.tradeoffs.map(t => `<li>${t}</li>`).join('');
    document.getElementById('adv-sens').innerHTML = data.analysis.sensitivity.map(s => `<li>${s}</li>`).join('');
    document.getElementById('adv-uncert').textContent = data.analysis.uncertainty;

    // Phase 6: Scenario World Sim
    const sc = data.scenarios;
    document.getElementById('scenarios-grid').innerHTML = `
        <div class="info-box" style="border-top: 2px solid var(--expert-opt)"><strong>Best Case</strong><p style="font-size:0.75rem; margin-top:0.5rem;">${sc.best}</p></div>
        <div class="info-box" style="border-top: 2px solid var(--accent-blue)"><strong>Base Case</strong><p style="font-size:0.75rem; margin-top:0.5rem;">${sc.base}</p></div>
        <div class="info-box" style="border-top: 2px solid var(--expert-risk)"><strong>Worst Case</strong><p style="font-size:0.75rem; margin-top:0.5rem;">${sc.worst}</p></div>
        <div class="info-box" style="border-top: 2px solid #ef4444; background: rgba(239,68,68,0.05)"><strong>Black Swan</strong><p style="font-size:0.75rem; margin-top:0.5rem;">${sc.black_swan}</p></div>
    `;

    // Phase 7 & 8: Optimization & Impact
    document.getElementById('opt-choice').textContent = data.optimization.optimal_choice;
    document.getElementById('opt-alts').innerHTML = data.optimization.alternatives.map(a => `<li>${a}</li>`).join('');
    
    document.getElementById('imp-short').textContent = data.impact.short_term;
    document.getElementById('imp-second').textContent = data.impact.second_order;
    document.getElementById('imp-long').textContent = data.impact.long_term;

    // Phase 9, 10, 11: Stress, Critique, Ethics
    document.getElementById('stress-test').innerHTML = data.stress_test.map(s => `<li>${s}</li>`).join('');
    document.getElementById('critique').innerHTML = data.critique.map(c => `<li>${c}</li>`).join('');
    document.getElementById('ethics').innerHTML = `
        <li><strong>Biases:</strong> ${data.bias_ethics.biases.join(', ')}</li>
        <li style="color:var(--expert-risk)"><strong>Ethical Risks:</strong> ${data.bias_ethics.ethical_risks.join(', ')}</li>
        <li style="color:var(--expert-opt)"><strong>Corrections:</strong> ${data.bias_ethics.corrections.join(', ')}</li>
    `;

    // Phase 12 & 13: Recursion & Memory
    document.getElementById('final-decision').textContent = data.final_refined_decision;
    document.getElementById('learning').innerHTML = data.learning.map(l => `<li>${l}</li>`).join('');
}
