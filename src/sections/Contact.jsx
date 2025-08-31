import { Particles } from "../components/Particles.jsx";

const Contact = () => {
  return (
    <section className="relative flex items-center c-space section-spacing" id="contact">
      <Particles
        className="absolute inset-0 -z-50"
        quantity={100}
        ease={80}
        color={"#ffffff"}
        refresh
      />
      <div className="flex flex-col items-center justify-center max-w-md p-5 mx-auto border border-white/10 rounded-2xl bg-primary">
        <h2 className="text-heading text-center">Contact</h2>
        <p className="text-neutral-400 text-center mt-4">
          Get in touch with me for collaborations and opportunities.
        </p>
      </div>
    </section>
  );
};

export default Contact;
