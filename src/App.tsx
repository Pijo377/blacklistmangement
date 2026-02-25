import React, { useState } from 'react';

const App: React.FC = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [activeCategory, setActiveCategory] = useState('SSN');

  const categories = [
    { name: 'SSN', icon: 'fingerprint' },
    { name: 'Email', icon: 'alternate_email' },
    { name: 'IP Address', icon: 'public' },
    { name: 'Device ID', icon: 'devices' },
    { name: 'Phone', icon: 'call' },
    { name: 'Name', icon: 'person' },
    { name: 'Bank Account', icon: 'account_balance_wallet' },
    { name: 'Routing No', icon: 'route' },
    { name: 'Address', icon: 'home' },
    { name: 'Zip Code', icon: 'location_on' },
  ];

  const blacklistData = [
    { id: 1, value: '416-49-8908', date: 'Oct 12, 2023' },
    { id: 2, value: '466-49-8908', date: 'Oct 14, 2023' },
    { id: 3, value: '654-18-7459', date: 'Nov 02, 2023' },
    { id: 4, value: '748-24-5253', date: 'Nov 15, 2023' },
    { id: 5, value: '510-12-3212', date: 'Dec 01, 2023' },
    { id: 6, value: '123-45-6789', date: 'Dec 05, 2023' },
    { id: 7, value: '987-65-4321', date: 'Dec 10, 2023' },
  ];

  return (
    <div className={`flex flex-1 ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      {/* Sidebar */}
      <aside id="main-sidebar" className="w-64 border-r border-slate-200 dark:border-slate-800 bg-card-light dark:bg-card-dark flex-shrink-0 flex flex-col">
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-100 dark:border-slate-800/50">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white shrink-0">
              <span className="material-symbols-outlined text-lg">account_balance</span>
            </div>
            <span className="logo-text font-bold text-lg tracking-tight text-slate-800 dark:text-white whitespace-nowrap">SparkLMS</span>
          </div>
          <button
            className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-500"
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          >
            <span className="material-symbols-outlined text-xl">
              {isSidebarCollapsed ? 'menu' : 'menu_open'}
            </span>
          </button>
        </div>
        <nav className="flex-1 p-2 space-y-1 mt-2">
          <a className="flex items-center gap-3 p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors" href="#">
            <span className="material-symbols-outlined text-[20px]">dashboard</span>
            <span className="nav-text text-sm font-medium whitespace-nowrap">Dashboard</span>
          </a>
          <a className="flex items-center gap-3 p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors" href="#">
            <span className="material-symbols-outlined text-[20px]">group</span>
            <span className="nav-text text-sm font-medium whitespace-nowrap">Customers</span>
          </a>
          <a className="flex items-center gap-3 p-2 bg-primary/10 text-primary rounded-lg transition-colors" href="#">
            <span className="material-symbols-outlined text-[20px]">block</span>
            <span className="nav-text text-sm font-medium whitespace-nowrap">Blacklist</span>
          </a>
          <a className="flex items-center gap-3 p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors" href="#">
            <span className="material-symbols-outlined text-[20px]">settings</span>
            <span className="nav-text text-sm font-medium whitespace-nowrap">Settings</span>
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-card-light dark:bg-card-dark flex items-center justify-between px-6 shrink-0">
          <h1 className="text-lg font-semibold text-slate-800 dark:text-white">Unified Blacklist Dashboard</h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-full">
              <div className="w-6 h-6 rounded-full overflow-hidden">
                <img alt="User profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBeE8io6YZ4wuZHcABIsHiU6yVK1FJ_Ktg5yk8hpfACWgVorOY2-DE6ZsOpzU10D4H1U3q2LYamNSGjI8hFeN9bVbKYzDGmyjPZjf2d9T5VWeZnd-InDLDmvJZzgBDpDsMTb9mBKqSAxohedSln4_eyG6aZ6xgLH5KSlJXC4zzhUQoIWAYQa4vVDQ4kBCCkUhCAmgxjEfVq8x3L6SsxfqKHUPRbCRdqNJ_J3SJYlWHjpFk7Z0TkKJiQ5rNMOgtXik9fgHqkwlL-StME"/>
              </div>
              <span className="text-xs font-semibold dark:text-white">Admin</span>
            </div>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden">
          {/* Categories Sub-sidebar */}
          <div className="w-48 xl:w-56 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-card-dark flex-shrink-0 flex flex-col overflow-hidden">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800/50 flex items-center gap-2">
              <span className="material-symbols-outlined text-sm text-slate-400">category</span>
              <h3 className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Categories</h3>
            </div>
            <nav className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1">
              {categories.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => setActiveCategory(cat.name)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-colors ${
                    activeCategory === cat.name
                      ? 'bg-primary text-white font-semibold shadow-sm shadow-primary/20'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">{cat.icon}</span>
                  {cat.name}
                </button>
              ))}
            </nav>
          </div>

          {/* Table Area */}
          <div className="flex-1 bg-slate-50/50 dark:bg-slate-900/40 p-4 overflow-hidden flex flex-col">
            <div className="bg-card-light dark:bg-card-dark rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-full overflow-hidden">
              <div className="p-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0">
                <div className="relative w-64">
                  <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">search</span>
                  <input className="w-full pl-8 pr-3 py-1.5 bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 rounded-lg focus:ring-primary text-xs dark:text-white" placeholder="Search entries..." type="text"/>
                </div>
                <div className="flex gap-2">
                  <button className="flex items-center gap-1 px-2.5 py-1.5 text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 rounded-lg hover:bg-emerald-100 border border-emerald-200/50 uppercase tracking-tighter">
                    <span className="material-symbols-outlined text-sm">grid_on</span> Export
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-auto custom-scrollbar">
                <table className="w-full text-left border-collapse">
                  <thead className="sticky top-0 z-10 bg-white dark:bg-card-dark">
                    <tr className="bg-slate-50/80 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800">
                      <th className="px-4 py-3 text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-1/2">{activeCategory} Number</th>
                      <th className="px-4 py-3 text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Date Added</th>
                      <th className="px-4 py-3 text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {blacklistData.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors group">
                        <td className="px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 font-mono">{item.value}</td>
                        <td className="px-4 py-2 text-[11px] text-slate-500">{item.date}</td>
                        <td className="px-4 py-2 text-right">
                          <button className="p-1 text-slate-400 hover:text-red-500 rounded transition-colors opacity-0 group-hover:opacity-100">
                            <span className="material-symbols-outlined text-base">delete</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0 bg-white dark:bg-card-dark">
                <span className="text-[10px] text-slate-500 font-medium">1-7 of 142</span>
                <div className="flex items-center gap-1">
                  <button className="p-1 text-slate-400 hover:text-slate-700 bg-slate-50 rounded disabled:opacity-50">
                    <span className="material-symbols-outlined text-base">chevron_left</span>
                  </button>
                  <button className="w-6 h-6 flex items-center justify-center text-[10px] font-bold bg-primary text-white rounded">1</button>
                  <button className="p-1 text-slate-400 hover:text-slate-700 bg-slate-50 rounded">
                    <span className="material-symbols-outlined text-base">chevron_right</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Add and Import */}
          <div className="w-72 xl:w-80 border-l border-slate-200 dark:border-slate-800 bg-white dark:bg-card-dark p-4 overflow-y-auto custom-scrollbar flex flex-col gap-6 shrink-0">
            <section className="space-y-3">
              <h2 className="text-[11px] font-bold text-slate-500 dark:text-white flex items-center gap-2 uppercase tracking-widest">
                <span className="material-symbols-outlined text-primary text-base">add_circle</span> Add Entry
              </h2>
              <div className="space-y-2">
                <div>
                  <label className="block text-[10px] font-semibold text-slate-500 mb-1">{activeCategory} Number</label>
                  <input className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 rounded-lg focus:ring-primary text-xs dark:text-white" placeholder={activeCategory === 'SSN' ? "000-00-0000" : `Enter ${activeCategory}`} type="text"/>
                </div>
                <div className="flex gap-2 pt-1">
                  <button className="flex-1 bg-primary hover:bg-blue-700 text-white text-[11px] font-bold py-2 rounded-lg transition-all shadow-sm shadow-primary/10 flex items-center justify-center gap-2 uppercase tracking-tighter">
                    Add
                  </button>
                  <button className="flex-1 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 text-[11px] font-bold py-2 rounded-lg transition-all flex items-center justify-center gap-2 uppercase tracking-tighter">
                    Cancel
                  </button>
                </div>
              </div>
            </section>

            <div className="h-[1px] bg-slate-100 dark:bg-slate-800"></div>

            <section className="space-y-4">
              <h2 className="text-[11px] font-bold text-slate-500 dark:text-white flex items-center gap-2 uppercase tracking-widest">
                <span className="material-symbols-outlined text-primary text-base">upload_file</span> Bulk Import
              </h2>
              <div className="p-3 bg-primary/5 dark:bg-primary/10 rounded-lg border border-primary/10 flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-lg">description</span>
                <div className="flex-1">
                  <p className="text-[10px] font-bold text-primary">Template</p>
                  <p className="text-[9px] text-slate-500 font-medium">Download CSV format</p>
                </div>
                <button className="text-primary hover:text-blue-700">
                  <span className="material-symbols-outlined text-lg">download</span>
                </button>
              </div>
              <div className="space-y-3">
                <div className="group relative">
                  <label className="block text-[10px] font-semibold text-slate-500 mb-1 uppercase tracking-tighter">Choose Import File</label>
                  <div className="relative flex items-center">
                    <input className="w-full text-[10px] text-slate-500 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-[10px] file:font-semibold file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200 cursor-pointer bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-1" type="file"/>
                  </div>
                  <p className="mt-1 text-[8px] text-slate-400 font-medium">Supported formats: .CSV, .XLSX (Max 10MB)</p>
                </div>
                <button className="w-full bg-slate-900 dark:bg-slate-200 text-white dark:text-slate-900 text-xs font-bold py-2.5 rounded-lg hover:opacity-90 transition-all flex items-center justify-center gap-2 mt-2">
                  <span className="material-symbols-outlined text-base">publish</span>Import
                </button>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
