import { Link } from "wouter";

export default function ComingSoon() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background text-foreground">
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold text-primary">Coming Soon</h1>
        <p className="text-muted-foreground text-lg max-w-md mx-auto">
          This section is currently under construction. Please check back later.
        </p>
        <Link href="/" className="inline-block px-6 py-3 bg-secondary text-white rounded-md font-medium hover:bg-secondary/90 transition-colors">
          Return Home
        </Link>
      </div>
    </div>
  );
}
