import Socials from "./Socials";

const Footer: React.FC = () => {
    return (
        <footer className="mt-10 w-screen">
            <div className="container mx-auto flex justify-center items-center py-10 px-6">
                <div className="glass glass-inner rounded-2xl px-6 py-4">
                    <Socials/>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
