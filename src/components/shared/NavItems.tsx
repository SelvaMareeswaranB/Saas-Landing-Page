interface NavItemProps {
  href: string;
  text: string;
}

const NavItems = ({ href, text }: NavItemProps) => {
  return (
    <li>
      <a href={href}         className="duration-300 font-medium ease-linear txt-h2 hover:text-amber-500 py-3"
>{text}</a>
    </li>
  );
};

export default NavItems;
