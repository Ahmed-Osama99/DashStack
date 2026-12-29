const PageHead = ({ title, children }) => (
  <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 px-4 pt-8 pb-5 md:px-8">
    <h1 className="display text-3xl md:text-4xl">{title}</h1>
    {children}
  </div>
);

export default PageHead;
