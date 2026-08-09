const Footer = () => {
  return (
    <footer data-theme="mytheme" className="bg-base-300 text-base-content">
      <div className="footer sm:footer-horizontal p-10">
        <aside className="flex flex-col gap-2">
         <p className="text-lg">
  <span className="text-primary">Personae</span>
  <br />
  Your AI-powered personal stylist.</p>
        </aside>
        <nav>
          <h6 className="title  text-primary text-lg">Services</h6>
          <a className="cursor-pointer py-1 hover:text-primary transition">Skin tone Analysis</a>
          <a className="cursor-pointer py-1 hover:text-primary transition">Body type detection</a>
          <a className="cursor-pointer py-1 hover:text-primary transition">Style Recommendations</a>
          <a className="cursor-pointer py-1 hover:text-primary transition">AI stylist chat</a>
        </nav>
        <nav>
          <h6 className="title text-primary text-lg">Company</h6>
          <a className="hover:text-primary transition py-1 cursor-pointer">About us</a>
          <a className="hover:text-primary transition py-1 cursor-pointer">Privacy Policy</a>
          <a className="hover:text-primary transition py-1 cursor-pointer">Terms of Service</a>
          <a className="hover:text-primary transition py-1 cursor-pointer">Contact Us</a>
        </nav>
<nav>
  <h6 className="title  text-footer-title text-primary text-lg">Social</h6>
  <div className="grid grid-flow-col gap-6">
    <a
      href="https://twitter.com"
      target="_blank"
      rel="noopener noreferrer"
      className="py-1 tooltip tooltip-bottom hover:text-primary transition"
      data-tip="Twitter" >
      <svg
        className="fill-current "
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24">
        <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
      </svg>
    </a>
    <a
      href="https://youtube.com"
      target="_blank"
      rel="noopener noreferrer"
      className="py-1 tooltip tooltip-bottom hover:text-primary transition"
      data-tip="YouTube" >
      <svg
        className="fill-current "
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24" >
        <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
      </svg>
    </a>
    <a
      href="https://facebook.com"
      target="_blank"
      rel="noopener noreferrer"
      className="py-1 tooltip tooltip-bottom p-0 hover:text-primary transition"
      data-tip="Facebook">
      <svg
        className="fill-current"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24" >
        <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
      </svg>
    </a>
  </div>
</nav>
      </div>
      <div className="text-center">
        <div className="divider my-3 w-3/4 mx-auto"></div>
        <p className="py-8">
          Copyright © {new Date().getFullYear()} - All rights reserved by Personae
        </p>
      </div>
    </footer>
  );};
export default Footer;


