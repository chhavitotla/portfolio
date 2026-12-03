const NotFound = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="text-center">
      <h1 className="mb-4 font-display text-8xl font-extrabold text-tomato">404</h1>
      <p className="text-xl text-muted-foreground mb-4">Oops! Page not found</p>
      <a href="/" className="font-hand text-2xl underline">
        Return to Home
      </a>
    </div>
  </div>
);

export default NotFound;
