import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    turbopack: {
        rules: {
            '*.css': {
                loaders: ['@tailwindcss/turbopack'],
                as: '*.css'
            }
        }
    },
    /*
     * Agent rules live in .claude/rules/nextjs.md instead of auto generated AGENTS.md. To get the latest rules, set to `true` and run `npm run dev` by an agent, or as an agent:
     * `AI_AGENT=fakeAgentName npm run dev`
     */
    agentRules: false
};

export default nextConfig;
