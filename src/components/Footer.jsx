function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-5 text-center mt-auto text-sm text-slate-500">
      <p>
        &copy; {new Date().getFullYear()} EMS — Employee Management System. All
        rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
