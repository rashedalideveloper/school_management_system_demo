const Sidebar = ({ menu, title }) => {
    return (
        <div className="w-[25%] min-h-screen bg-white border-amber-200 border-r-4 rounded-r-2xl p-4 m-4">
            <h1 className="text-2xl font-bold text-blue-600 mb-6">
                {title}
            </h1>

            <div className="space-y-4">
                {menu.map((item, index) => {
                    const Icon = item.icon;

                    return (
                        <button
                            key={index}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all"
                        >
                            <Icon size={20} />
                            <span className="text-sm font-medium">{item.title}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default Sidebar;