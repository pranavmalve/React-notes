import React from "react";
import Card from "./component/Card";

const App = () => {
  const jobOpenings = [
    {
      brandLogo:
        "data:image/jpeg;base64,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",
      companyName: "Google",
      datePosted: "5 days ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$45/hr",
      location: "Mumbai, India",
    },
    {
      brandLogo:
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAsVBMVEX///8AAAD+mQD29vb+//1bW1v8/Pz5+fkXFxf+lgANDQ0QEBAgICAZGRlsbGwcHBzMzMy6urrw8PBFRUXb29vm5uYlJSU6OjqMjIxAQECzs7NKSkqpqakuLi7BwcGBgYH8jgB1dXWcnJz4woL34sRkZGRSUlL8+fD78uT87NL879z1uW74xov6q0b5oyn2nRf20Z7527P1pTf8+eD5u2j46sL0r1X3z4/3xHr8tWX9miJyO5BsAAAE2ElEQVR4nO2ZC3OqOhCAASkQHgIW0VoVVFpEq1XU2vb//7C7IeoBn9e5Qs7c2W/GzjQ88rm7CQkKAoIgCIIgCIIgCIIgCIIgCIL8n6h5Tt91XcdTeJsw1GZn0PM1XQR0y2+1nQZvJaHzJh7zMmzyNFI7/olSRrvGzalZP68EvPIKlqNfdBJF3+Pi5BlXnESxxyODzatKwBsHqcv1tMep3Klz00msVy71UhQIXMfpvh5ZVT29O/nOte6+tcc1f4Nc34Z7aPYKUt0rNyiB2uuFvtt5qUG1Ul7u8aKpuQP9vFTFk0IzVzztwoFWTuqpWinBGwZPPcugD5p+QeqFoxSj1nQ6xSHWeOYudcpfKVUYltyllFqt4fU7gfmXSCme2w3e8sOOt1TDrbcurIl5STnBBR9+Ut7pToa7VPe6Eg8p9WrmOEmdOunP9cHA5yk1LAq16v2GonCe0YurObG933vylFLe80q5jSeV0v2eb3CQKi7RcwsFKuWbvm9WLEX3KIVNX36VR9dTvmmZvl6plEq344WCyr+PoitP27R7VpWRUmA1oGTZy1adOtTOOw0e2+IpgteDJstkR56yC0rf/YESlYK53DQsQ4SPLQbQqNbo7kGtKQ7YaLqp65phUiklO79caPfQfyBCn5opWpqtiW0wUqkVDeJQtG0DpDTLNLT3BngC5Top0DWVqou2ZloQE03U9LaiQIgyKUV41sCUStm6rbeau8iWCxipTMowoXPLggTWVSYFf6HYbA0aqRScIrpwQfY9SpWi2VCplG4ahgaRsgEmleXpLas1iBTUuqnBFpleoDRKfl+sqDQZdHMOEYEhqOk6xENRBRWSSNt1C0alIUKzAR9PUOECVb153wdQXEm97B98p++snip8x3j0OG45NHze4MRJFIPqpISjrvXX+uD9/PahwndUt1edeyp8x3j1FXqBTnVSwrn6YfTzWxzNvX2rx9G4ECqtn3/BblT8s8P5BLaoxWFmqP4HGsc8dRqwqXv34rPsSUqW4XPU1jyuq+dDUWeDM8jm8eOrHioln+nAC2BRwDBf6k5uNTC0zKGwc4rHSRRFkzHc4tGGk2lyprXmuF2g4x7/RuvR4qLfJPqYSSQMCZmP4gcrycLkM1yPs27uIZmFICQRQiQpPPet/iMbEs4X9140mn5sl5C8RUqkcPLo9EGIlvCFZ9E9982duwolafxYJcYyBK3p6u4RRWspDqVZXMJQlIVoTsvj+57akOXJOoSsb0Ly8XAjRvIJBUuk0eqmyz4o0Q+MvY0gLEKyLElKiNdgBd18Lf/F+JaTrQSlJEGg5C8yL8sJrLYk0yKzjxvhWi1+IK4w6JZ0QvkNy8pelpMkpVY0XPNtND4u3ex/eRxt0xCGBZyVRrRlEc4ePXUWux1/h9JOi6Q/H9GqIBYny9HPHA6xM76YSxpGZT4F6Yy1WRMWLZpHmLE/Z+vv79Hoe/o1l+gMfjg427DYRTSHZUrRu8vL9NBzZkYJCSk2Sot4l89J9PiH8TmWP3mDE0iYLsqYLG8gR9Nfcl4MWrM5o5rwHITY+ipejlLyp4Sy0QbM14uJwNJcoVPOLk4W0/T3l1WV9DtP14vkZJ6oWir7G6/o2jJKkpizDoPNlfJRA4IgCIIgCIIgCIIgCIIgCILczz82jVC4j95BWgAAAABJRU5ErkJggg==",
      companyName: "Amazon",
      datePosted: "2 weeks ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$40/hr",
      location: "Mumbai, India",
    },
    {
      brandLogo: "https://pngimg.com/uploads/meta/meta_PNG12.png",
      companyName: "Meta",
      datePosted: "1 week ago",
      post: "Backend Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$60/hr",
      location: "Mumbai, India",
    },
    {
      brandLogo:
        "https://substackcdn.com/image/fetch/$s_!G1lk!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ed3d547-94ff-48e1-9f20-8c14a7030a02_2000x2000.jpeg",
      companyName: "Apple",
      datePosted: "3 days ago",
      post: "iOS Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$55/hr",
      location: "Mumbai, India",
    },
    {
      brandLogo:
        "https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456",
      companyName: "Netflix",
      datePosted: "10 days ago",
      post: "Data Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$70/hr",
      location: "Mumbai, India",
    },
    {
      brandLogo:
        "https://download.logo.wine/logo/Microsoft_Store/Microsoft_Store-Logo.wine.png",
      companyName: "Microsoft",
      datePosted: "4 days ago",
      post: "Cloud Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$50/hr",
      location: "Mumbai, India",
    },
    {
      brandLogo:
        "https://www.nvidia.com/content/dam/en-zz/Solutions/about-nvidia/logo-and-brand/nvidia-og-image-white-bg-1200x630.jpg",
      companyName: "NVIDIA",
      datePosted: "2 days ago",
      post: "AI/ML Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$75/hr",
      location: "Mumbai, India",
    },
    {
      brandLogo:
        "data:image/png;base64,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",
      companyName: "Adobe",
      datePosted: "6 days ago",
      post: "UI/UX Designer",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: "$35/hr",
      location: "Mumbai, India",
    },
    {
      brandLogo:
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKYAAACUCAMAAAAu5KLjAAAAYFBMVEUAAAD///+qqqrd3d3JyckxMTEPDw/s7Ow2NjZsbGwTExNMTEx6enqKioogICD6+vr09PTAwMDX19ezs7OZmZmBgYFkZGRERERXV1fj4+MrKysbGxtycnKfn5+6urqSkpI04MDgAAADDUlEQVR4nO2XWbOiMBBG2TQsCiRsCSL+/3852YQEvTM+CLem6jsvapqUx07SaYMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA6gaChNLv7YOaKUtmVw7hJKo9vviPlkJAzDyB/LhRxLTlJXvoryd8R83mrGjmYMzc+B5jeB5jf5TDPlWddNfMhf5g88u0w9Py0D52EYCllry4I7o0doFi2rQoWIss3siOlAnVwHO3QScUx4MM2iqh4HauadUdGQaFifKyOyRlhnBlP1oX/U6qU9TlNEVejCFs8h8QJ1u2o2Zs6BmoaKzYlNHRnNU6mxrJKGChO5LpqW+7GawvQm46yXUugPt1m/N0t9SnT6+KpZN3wcv9e1fKJJ/afNWl78HXBXnix/aor+a4afas7nNTSpfBJVaNRC1+t5yhv1ubOa1aY1PEAzLtxYqyRkOvmyGS2FmtRYTfFlyw80/WChe9EgUMkjXrVvzCZIX+ccoUm4H9S1dAiILpXXlW6Wu5P0RrM7XDPeHFe16tKmDt8h96TW/PbW/Lcm20x4qKRlP2jKNO6j2ROz811S979Q/E7zp2zuplnYzL2oL5dl6k+4qzGuNefihXInzZyZvbY1WTRr/ziMVG2EMlA3pTgHr+yjqeuIf/mmzNUMqVd2pspskk6FNm3dnpqZWr7aTae5exbN2i3iJbNP57qKu5191u+pGejcifXaa2tfMyTT+rDuipLlx9BxiXBCHntqFtpF2JyNs20vndajfnbhg2mQtdugu7fk+fOu8thV820/TV2wVdLotbsnSw/s9Zvkzk/pxQatw2SzPqWn4mF60TnYUdPpfg2sdk967AerZat2ZDNPWe6nGdxa7wupXtvlFiqoG4yd+jQxN0JMudhPU57SZrlV2LUMnreQKlYiKK9sVfG6uvS+RhpbLPZpPSx530UJY7TN1Jnop2nislwW8lV9+5DdKWNJdOHbeUP2mJOEysizQ8nlnCndPvdF07Isf/7zcpPBd5fO3yIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4//gBZdSia7Tmv0wAAAABJRU5ErkJggg==",
      companyName: "Uber",
      datePosted: "8 days ago",
      post: "Mobile Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$48/hr",
      location: "Mumbai, India",
    },
    {
      brandLogo:
        "data:image/png;base64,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",
      companyName: "Salesforce",
      datePosted: "3 weeks ago",
      post: "DevOps Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$65/hr",
      location: "Mumbai, India",
    },
  ];

  return (
    <div className="parent">
      {jobOpenings.map(function (elem, idx) {
        return (
          <div className="key={idx}">
            <Card
              brandLogo={elem.brandLogo}
              company={elem.companyName}
              datePosted={elem.datePosted}
              post={elem.post}
              tag1={elem.tag1}
              tag2={elem.tag2}
              pay={elem.pay}
              location={elem.location}
            />
          </div>
        );
      })}
    </div>
  );
};
export default App;
