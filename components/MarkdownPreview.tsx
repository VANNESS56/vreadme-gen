"use client";

export default function MarkdownPreview({ data }: { data: any }) {
  const githubUser = data.github || "username";
  
  // Format Skills menjadi Badges yang keren
  const renderBadges = () => {
    if (!data.skills) return "";
    return data.skills.split(',').map((s: string) => {
      const skill = s.trim().replace(/ /g, "%20");
      return `![${s}](https://img.shields.io/badge/-${skill}-0a0a0a?style=for-the-badge&logo=${skill}&logoColor=white&border=111)`;
    }).join(' ');
  };

  const markdownRaw = `
# 🚀 Hi, I'm ${data.name}
### ${data.role}

<p align="left">
  <img src="https://komarev.com/ghpvc/?username=${githubUser}&label=Profile%20Views&color=0e7afe&style=flat" alt="views" />
</p>

> ${data.bio}

### 🛠 Tech Stack
${renderBadges()}

### 📊 My GitHub Stats
<p align="center">
  <img src="https://github-readme-stats.vercel.app/api?username=${githubUser}&show_icons=true&theme=dark&hide_border=true&bg_color=050505&title_color=3b82f6&text_color=ffffff" width="48%" />
  <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=${githubUser}&layout=compact&theme=dark&hide_border=true&bg_color=050505&title_color=3b82f6&text_color=ffffff" width="48%" />
</p>

---
<p align="center">
  Built with ❤️ using [README.gen](https://your-link.com)
</p>
  `;

  return (
    <div className="space-y-6">
      {/* Visual UI Preview (Bento Style) */}
      <div className="grid grid-cols-6 gap-4 font-sans">

        {/* Box 1: Intro */}
        <div className="col-span-6 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-[#111] dark:to-[#0a0a0a] border border-gray-300 dark:border-[#222] p-8 rounded-3xl relative overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300">
          <div className="relative z-10">
            <span className="text-blue-500 text-xs font-bold tracking-[0.2em] uppercase">Available for work</span>
            <h1 className="text-4xl font-black mt-2 tracking-tighter text-gray-900 dark:text-white">{data.name}</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2 max-w-md leading-relaxed">{data.bio}</p>
          </div>
          {/* Decorative Circle */}
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-600/10 blur-[80px] rounded-full"></div>
        </div>

        {/* Box 2: Skills (Bento Small) */}
        <div className="col-span-6 md:col-span-4 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-[#111] dark:to-[#0a0a0a] border border-gray-300 dark:border-[#222] p-6 rounded-3xl shadow-lg hover:shadow-xl transition-shadow duration-300">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Top Skills</h3>
          <div className="flex flex-wrap gap-2">
            {data.skills.split(',').map((skill: string, i: number) => (
              <span key={i} className="px-4 py-2 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-[#050505] dark:to-[#0a0a0a] border border-gray-300 dark:border-[#222] rounded-full text-xs font-semibold text-gray-900 dark:text-white hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-700 transition duration-300 cursor-pointer">
                {skill.trim()}
              </span>
            ))}
          </div>
        </div>

        {/* Box 3: Social/Stats Placeholder */}
        <div className="col-span-6 md:col-span-2 bg-gradient-to-br from-blue-600 to-blue-700 p-6 rounded-3xl flex flex-col justify-center items-center text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
          <p className="text-white/80 text-xs font-bold uppercase tracking-widest">GitHub Status</p>
          <div className="text-3xl font-black text-white mt-1 underline decoration-2 underline-offset-4">ACTIVE</div>
        </div>

        {/* Box 4: Stats Preview Image */}
        <div className="col-span-6 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-[#0a0a0a] dark:to-[#111] border border-gray-300 dark:border-[#1a1a1a] p-4 rounded-3xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="aspect-[2/1] bg-gradient-to-br from-gray-200 to-gray-300 dark:from-[#111] dark:to-[#0a0a0a] rounded-2xl flex items-center justify-center border border-dashed border-gray-400 dark:border-[#333] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-transparent"></div>
                <p className="text-gray-500 text-sm font-medium relative z-10">GitHub Stats Card Visualization</p>
            </div>
        </div>

      </div>

      {/* Copy Section */}
      <div className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-[#111] dark:to-[#0a0a0a] rounded-2xl p-4 border border-gray-300 dark:border-[#222] shadow-lg">
        <div className="flex justify-between items-center mb-3">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Generated Markdown</span>
        </div>
        <pre className="text-[11px] text-blue-400 overflow-x-auto leading-relaxed bg-gray-100 dark:bg-[#0a0a0a] p-3 rounded-lg border border-gray-300 dark:border-[#222]">
          {markdownRaw}
        </pre>
      </div>
    </div>
  );
}