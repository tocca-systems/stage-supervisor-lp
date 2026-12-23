/** @type {import('next').NextConfig} */
const nextConfig = {
  // next dev が AGENTS.md を自動で作らないようにする（アプリのリポジトリと同じ）
  agentRules: false,
  experimental: { agentUpgrade: false },
}

module.exports = nextConfig
