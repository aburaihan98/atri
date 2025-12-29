import BlogPost from "../card/BlogPost";
import PageTopHeader from "../common/PageTopHeader";

export default function NewsBlog() {
  return (
    <section className="Container relative bg-[#FAFAFA]">
      <div className="">
        <PageTopHeader
          label="our latest news & blog"
          titleLight="Explore the Latest in"
          titleBold1="Design,"
          titleBold2="Tech & Strategy"
          description="You are a startup looking to launch with impact or an established brand aiming to scale, our packages are designed to deliver creativity"
        />
        <div className="">
          <BlogPost />
        </div>
      </div>
    </section>
  );
}
