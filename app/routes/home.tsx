import ResumeCard from "~/components/ResumeCard";
import type { Route } from "./+types/home";
import Navbar from "~/components/Navbar";
import { resumes } from "../../constants";
import { usePuterStore } from "~/lib/puter";
import { useNavigate } from "react-router";
import { useEffect } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resumind" },
    { name: "description", content: "Smart feedback for your dream" },
  ];
}

export default function Home() {
   const { auth } = usePuterStore();
  const navigate = useNavigate();

  useEffect(() => {
    if(!auth.isAuthenticated) navigate('/auth?next=/');
  },[auth.isAuthenticated ])


  return <main className="bg-[url('/images/bg-main.svg')] bg-cover" >
    <Navbar/>
    <section className="main-section" >
      <div className="page-heading py-16" >
        <h1 className="text-6xl  text-gradient leading-tight tracking-[-2px] font-semibold" >Track Youer Application & Resume Ratings</h1>
        <h2>Review Your submissions and check AI-powerd feedback.</h2>
      </div>
   

    {resumes.length > 0 && (
      <div className="flex flex-wrap max-lg:flex-col gap-6 items-start  w-full max-w-[1850px] justify-evenly" >
        {resumes.map((resume) => (
          <ResumeCard key={resume.id} resume={resume} />
        ))}
      </div>
    )}
     </section>
  </main>
}
