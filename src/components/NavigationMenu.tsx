import Link from "next/link";

const NavigationMenu = () => {
  const menuItems = [
    { label: "Shop All", href: "/shop" },
    { label: "Electronics", href: "/electronics" },
    { label: "Clothing", href: "/clothing" },
    { label: "Accessories", href: "/accessories" },
  ];

  return (
    <nav className="flex items-center space-x-2">
      {menuItems.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className="text-black font-[inter] text-[.875rem] hover:bg-[#ededed] p-2 rounded-xl transition-all duration-200 font-medium"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
};

export default NavigationMenu;
