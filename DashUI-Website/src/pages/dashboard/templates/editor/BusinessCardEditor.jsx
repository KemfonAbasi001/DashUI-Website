import { useState, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { toPng } from "html-to-image";

import BusinessOne from '../../../../assets/imageNine-img.jpg'

import BusinessTwo from '../../../../assets/imageTen.png'
import BusinessThree from '../../../../assets/imageEleven.png'
import BusinessFour from '../../../../assets/imageTwelve.png'
import BusinessFive from '../../../../assets/imageThirteen.png'
import BusinessSix from '../../../../assets/imageForteen.png'
import BusinessSeven from '../../../../assets/imageFifteen.png'
import BusinessEight from '../../../../assets/imageSixteen.png'


function EditorShell({ children }) {
  return (
    <div className="min-h-full flex justify-center py-9.5">
      <div className="w-[93%] flex flex-col gap-4">
        <Link to="/dashboard/templates/business-cards">
          <p className="text-[14px] font-normal text-[#D1CFC0] flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-move-left-icon lucide-move-left h-4 w-4">
              <path d="M6 8L2 12L6 16"/>
              <path d="M2 12H22"/>
            </svg>
            Back to Business Card
          </p>
        </Link>
        {children}
      </div>
    </div>
  );
}


const placeholders = {
  name: "Sacha Dubois",
  occupation: "PORTRAIT PHOTOGRAPHER",
  mobile: "+123-456-7890",
  address: "123 Anywhere St., Any City, ST 12345",
  email: "hello@reallygreatsite.com",
  website: "www.reallygreatsite.com",
};


function displayValue(value) {
  return value.trim().length > 0 ? value : "";
}


function ensureScheme(url) {
  if (!url) return url;
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}


function QRCode({ value, size = 130, className = "" }) {
  const encoded = encodeURIComponent(ensureScheme(value));
  const src = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encoded}&color=545454&bgcolor=000000`;
  return (
    <img
      src={src}
      alt={`QR code linking to ${value}`}
      width={size}
      height={size}
      className={`bg-inherit p-2 block ${className}`}
    />
  );
}

async function downloadCard(ref, fileName) {
  if (!ref.current) return;

  try {
    const dataUrl = await toPng(ref.current, {
      pixelRatio: 3,
      cacheBust: true,
    });

    const link = document.createElement("a");
    link.download = fileName;
    link.href = dataUrl;
    link.click();
  } catch (err) {
    console.error("Failed to download card:", err);
  }
}

function DownloadButton({ onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="px-4 py-1.5 rounded-lg bg-[#D1CFC0] text-black text-[13px] font-medium hover:opacity-90 transition"
    >
      {label}
    </button>
  );
}


function BusinessOneLayout() {
  const [form, setForm] = useState({
    name: "",
    occupation: "",
    mobile: "",
    address: "",
    email: "",
    website: "",
  });

  const cardOneRef = useRef(null);
  const cardTwoRef = useRef(null);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const name = displayValue(form.name) || placeholders.name;
  const occupation = displayValue(form.occupation) || placeholders.occupation;
  const mobile = displayValue(form.mobile) || placeholders.mobile;
  const address = displayValue(form.address) || placeholders.address;
  const email = displayValue(form.email) || placeholders.email;
  const website = displayValue(form.website) || placeholders.website;

  const isLive = {
    name: displayValue(form.name).length > 0,
    occupation: displayValue(form.occupation).length > 0,
    mobile: displayValue(form.mobile).length > 0,
    address: displayValue(form.address).length > 0,
    email: displayValue(form.email).length > 0,
    website: displayValue(form.website).length > 0,
  };

  return (
    <div className="h-150 flex justify-between">

      <div className="w-[50%] h-full flex flex-col pl-6 gap-4">
        <p className="text-[15px] font-geist text-[#D1CFC0] self-center">Fill to see preview</p>

        <label htmlFor="name" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Name</label>
        <input
          type="text"
          id="name"
          placeholder="Sacha Dubois"
          value={form.name}
          onChange={handleChange("name")}
          className="w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"
        />

        <label htmlFor="occupation" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Occupation</label>
        <input
          type="text"
          id="occupation"
          placeholder="PORTRAIT PHOTOGRAPHER"
          value={form.occupation}
          onChange={handleChange("occupation")}
          className="tracking-[2px] w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"
        />

        <label htmlFor="mobile" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Mobile</label>
        <input
          type="text"
          id="mobile"
          placeholder="+123-456-7890"
          value={form.mobile}
          onChange={handleChange("mobile")}
          className="w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"
        />

        <label htmlFor="address" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Address</label>
        <input
          type="text"
          id="address"
          placeholder="123 Anywhere St., Any City, ST 12345"
          value={form.address}
          onChange={handleChange("address")}
          className="w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"
        />

        <label htmlFor="email" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Email</label>
        <input
          type="email"
          id="email"
          placeholder="hello@reallygreatsite.com"
          value={form.email}
          onChange={handleChange("email")}
          className="w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"
        />

        <label htmlFor="website" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Website Link</label>
        <input
          type="text"
          id="website"
          placeholder="www.reallygreatsite.com"
          value={form.website}
          onChange={handleChange("website")}
          className="w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"
        />
      </div>

      <div className="w-[53%] h-full px-3 flex items-center justify-center @container-size gap-6 flex-col">

        {/* Preview card 1: photo card */}
        <div className="flex flex-col items-center gap-2">
          <div
            ref={cardOneRef}
            className="bg-black text-[#aaaaaa] relative aspect-7/4 w-[min(100cqw,175cqh)] h-auto box-border overflow-hidden"
          >
              <img
                  src={BusinessOne}
                  alt=""
                  className="absolute top-0 -left-12.5 h-full w-auto max-w-none block"
              />

              <div className="absolute inset-0 bg-black/45 z-5"></div>

              <div className="flex flex-col gap-2 text-center w-[90%] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                  <h1 className="font-alex text-[45px] max-w-[80%] overflow-hidden leading-12 font-500 text-[#aaaaaa]">
                    {name}
                  </h1>
                  <p className="font-mont text-[12px] w-[80%] overflow-hidden leading-3.25 tracking-[2px] uppercase text-[#aaaaaa]">
                    {occupation}
                  </p>
              </div>
          </div>
          <DownloadButton
            onClick={() => downloadCard(cardOneRef, "business-card-photo.png")}
            label="Download Card 1"
          />
        </div>

        {/* Preview card 2: plain text card */}
        <div className="flex flex-col items-center gap-2">
          <div
            ref={cardTwoRef}
            className="bg-black text-[#aaaaaa] py-7 items-center aspect-7/4 w-[min(100cqw,175cqh)] h-auto flex flex-col justify-between box-border"
          >
              <div className="flex flex-col text-center w-[90%] ">
                  <h1 className="font-alex w-full overflow-hidden text-[43px] m-0 leading-13.25 font-500 text-[#aaaaaa]">
                    {name}
                  </h1>
                  <p className="font-mont text-[12px] overflow-hidden uppercase tracking-[2px] text-[#aaaaaa]">
                    {occupation}
                  </p>
              </div>

              <div className="font-mont text-center text-[13px] flex flex-col gap-3 w-[90%] ">
                  <div className={isLive.mobile || isLive.address ? "" : " text-[#888]"}>
                      <p>
                          Mobile:{" "}
                          <span className="inline-block max-w-[85%] overflow-hidden whitespace-nowrap align-bottom">
                              {mobile}
                          </span>
                      </p>
                      <p>
                          Address:{" "}
                          <span className="inline-block max-w-[80%] overflow-hidden whitespace-nowrap align-bottom">
                          {address}
                          </span>
                      </p>
                  </div>
                  <div className={isLive.email || isLive.website ? "" : " text-[#888]"}>
                      <p>
                          Email:{" "}
                          <span className="inline-block max-w-[85%] overflow-hidden whitespace-nowrap align-bottom">
                          {email}
                          </span>
                      </p>
                      <p>
                          Website:{" "}
                          <span className="inline-block max-w-[80%] overflow-hidden whitespace-nowrap align-bottom">
                          {website}
                          </span>
                      </p>
                  </div>
              </div>
          </div>
          <DownloadButton
            onClick={() => downloadCard(cardTwoRef, "business-card-text.png")}
            label="Download Card 2"
          />
        </div>

      </div>
    </div>
  );
}

function BusinessTwoLayout() {
  return (
    <div className="bg-lime-800 h-130 flex justify-between">
      <div className="bg-orange-200 w-[45%] h-full"></div>
      <div className="bg-black w-[53%] h-full p-3 flex items-center justify-center @container-size">
        
        <div className="bg-[chocolate] aspect-7/4 w-[min(100cqw,175cqh)] h-auto flex flex-col gap-1.25">
          <img src={BusinessTwo} alt="" className="w-full h-full object-cover block" />
        </div>
      </div>
    </div>
  );
}

function BusinessThreeLayout() {
  const [form, setForm] = useState({
    letter: "",
    name: "",
    occupation: "",
    mobile: "",
    address: "",
    contact: "",
  });

  const cardOneRef = useRef(null);
  const cardTwoRef = useRef(null);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const threePlaceholders = {
    letter: "A",
    name: "Aaron Loeb",
    occupation: "Founder",
    mobile: "+123-456-7890",
    address: "123 Anywhere St., Any City",
    contact: "www.reallygreatsite.com",
  };

  const letter = displayValue(form.letter) || threePlaceholders.letter;
  const name = displayValue(form.name) || threePlaceholders.name;
  const occupation = displayValue(form.occupation) || threePlaceholders.occupation;
  const mobile = displayValue(form.mobile) || threePlaceholders.mobile;
  const address = displayValue(form.address) || threePlaceholders.address;
  const contact = displayValue(form.contact) || threePlaceholders.contact;

  const isLive = {
    letter: displayValue(form.letter).length > 0,
    name: displayValue(form.name).length > 0,
    occupation: displayValue(form.occupation).length > 0,
    mobile: displayValue(form.mobile).length > 0,
    address: displayValue(form.address).length > 0,
    contact: displayValue(form.contact).length > 0,
  };

  return (
    <div className="h-150 flex justify-between">
      <div className="w-[50%] h-full flex flex-col pl-6 gap-3">
        <p className="text-[15px] font-geist text-[#D1CFC0] self-center">Fill to see preview</p>

        <label htmlFor="letter" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Huge Alphabet</label>
        <input
          type="text"
          id="letter"
          placeholder="A"
          maxLength={1}
          value={form.letter}
          onChange={handleChange("letter")}
          className="w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"
        />

        <label htmlFor="name" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Name</label>
        <input
          type="text"
          id="name"
          placeholder="Aaron Loeb"
          value={form.name}
          onChange={handleChange("name")}
          className="w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"
        />

        <label htmlFor="occupation" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Occupation</label>
        <input
          type="text"
          id="occupation"
          placeholder="Founder"
          value={form.occupation}
          onChange={handleChange("occupation")}
          className="w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"
        />

        <label htmlFor="mobile" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Mobile</label>
        <input
          type="text"
          id="mobile"
          placeholder="+123-456-7890"
          value={form.mobile}
          onChange={handleChange("mobile")}
          className="w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"
        />

        <label htmlFor="address" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Address</label>
        <input
          type="text"
          id="address"
          placeholder="123 Anywhere St., Any City"
          value={form.address}
          onChange={handleChange("address")}
          className="w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"
        />

        <label htmlFor="contact" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Website Link</label>
        <input
          type="text"
          id="contact"
          placeholder="www.reallygreatsite.com"
          value={form.contact}
          onChange={handleChange("contact")}
          className="w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"
        />
        <p className="text-[12px] text-[#AFAFAF] w-[85%] flex gap-2 items-center">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-info-icon lucide-info w-3.5 h-3.5">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 16v-4"/>
            <path d="M12 8h.01"/>
          </svg>
          This becomes the scannable QR code on Card 2.
        </p>
      </div>

      <div className="w-[50%] h-full p-3 flex flex-col gap-6 items-center">

        <div className="w-full flex-1 min-h-0 flex flex-col items-center justify-center gap-2">
          <div className="w-full flex-1 min-h-0 flex items-center justify-center @container-size">
            <div ref={cardOneRef} className="bg-black aspect-7/4 w-[min(100cqw,175cqh)] h-auto flex overflow-hidden">
              <div className="w-[45%]  h-full relative">
                <h1 className="font-Basker absolute h-full font-bold text-[15rem] text-[#545454]  bottom-30 z-300 uppercase -left-5">
                  {letter}
                </h1>
              </div>
              <div className="w-[55%]  h-full pr-4 pb-3 text-[#b4b4b4] text-right flex flex-col justify-end gap-4">
                <div className="bg-red-90 overflow-hidden">
                  <h1 className={"font-Basker font-semibold text-[1.1rem] w-full" + (isLive.name ? "text-[#b4b4b4]" : "text-[#888]")}>
                    {name}
                  </h1>
                  <p className={"font-Franklin font-normal text-[.9rem] italic " + (isLive.occupation ? "text-[#b4b4b4]" : "text-[#888]")}>
                    {occupation}
                  </p>
                </div>
                <div className={"text-[.8rem]  font-normal font-Franklin overflow-hidden " + (isLive.mobile || isLive.address || isLive.contact ? "" : "text-[#888]")}>
                  <p>{mobile}</p>
                  <p>{address}</p>
                  <p>{contact}</p>
                </div>
              </div>
            </div>
          </div>
          <DownloadButton
            onClick={() => downloadCard(cardOneRef, "business-card-three-a.png")}
            label="Download Card 1"
          />
        </div>


        <div className="w-full flex-1 min-h-0 flex flex-col items-center justify-center gap-2">
          <div className="w-full flex-1 min-h-0 flex items-center justify-center @container-size">
            <div ref={cardTwoRef} className="bg-black aspect-7/4 w-[min(100cqw,175cqh)] h-auto flex overflow-hidden">
              <div className="w-[50%] h-full pl-5 pb-5 flex flex-col justify-end items-start">
                <div className="flex flex-col items-start gap-1.5">
                  <QRCode value={contact} size={130} className="ring-1 ring-black/5" />
                </div>
              </div>
              <div className="w-[45%]  h-full relative">
                <h1 className="font-Basker absolute h-full font-bold text-[15rem] text-[#545454]  bottom-30 z-300 uppercase left-9">
                  {letter}
                </h1>
              </div>
            </div>
          </div>
          <DownloadButton
            onClick={() => downloadCard(cardTwoRef, "business-card-three-b.png")}
            label="Download Card 2"
          />
        </div>

      </div>
    </div>
  );
}

function BusinessFourLayout() {
  return (
    <div className="bg-lime-800 h-130 flex justify-between">
      <div className="bg-orange-200 w-[45%] h-full"></div>
      <div className="bg-black w-[53%] h-full p-3 flex items-center justify-center @container-size">
        <div className="bg-[chocolate] aspect-7/4 w-[min(100cqw,175cqh)] h-auto flex flex-col gap-1.25">
          <img src={BusinessFour} alt="" className="w-full h-full object-cover block" />
        </div>
      </div>
    </div>
  );
}


function BusinessFiveLayout() {
  return (
    <div className="bg-lime-800 h-130 flex justify-between">
      <div className="bg-orange-200 w-[45%] h-full"></div>
      <div className="bg-black w-[53%] h-full p-3 flex items-center justify-center @container-size">
        <div className="bg-[chocolate] aspect-7/4 w-[min(100cqw,175cqh)] h-auto flex flex-col gap-1.25">
          <img src={BusinessFive} alt="" className="w-full h-full object-cover block" />
        </div>
      </div>
    </div>
  );
}

function BusinessSixLayout() {
  return (
    <div className="bg-lime-800 h-130 flex justify-between">
      <div className="bg-orange-200 w-[45%] h-full"></div>
      <div className="bg-black w-[53%] h-full p-3 flex items-center justify-center @container-size">
        <div className="bg-[chocolate] aspect-7/4 w-[min(100cqw,175cqh)] h-auto flex flex-col gap-1.25">
          <img src={BusinessSix} alt="" className="w-full h-full object-cover block" />
        </div>
      </div>
    </div>
  );
}

function BusinessSevenLayout() {
  return (
    <div className="bg-lime-800 h-130 flex justify-between">
      <div className="bg-orange-200 w-[45%] h-full"></div>
      <div className="bg-black w-[53%] h-full p-3 flex items-center justify-center @container-size">
        <div className="bg-[chocolate] aspect-7/4 w-[min(100cqw,175cqh)] h-auto flex flex-col gap-1.25">
          <img src={BusinessSeven} alt="" className="w-full h-full object-cover block" />
        </div>
      </div>
    </div>
  );
}

function BusinessEightLayout() {
  return (
    <div className="bg-lime-800 h-130 flex justify-between">
      <div className="bg-orange-200 w-[45%] h-full"></div>
      <div className="bg-black w-[53%] h-full p-3 flex items-center justify-center @container-size">
        <div className="bg-[chocolate] aspect-7/4 w-[min(100cqw,175cqh)] h-auto flex flex-col gap-1.25">
          <img src={BusinessEight} alt="" className="w-full h-full object-cover block" />
        </div>
      </div>
    </div>
  );
}


const businessCardLayouts = {
  "business-one": BusinessOneLayout,
  "business-two": BusinessTwoLayout,
  "business-three": BusinessThreeLayout,
  "business-four": BusinessFourLayout,
  "business-five": BusinessFiveLayout,
  "business-six": BusinessSixLayout,
  "business-seven": BusinessSevenLayout,
  "business-eight": BusinessEightLayout,
};

function BusinessCardEditor() {
  const { templateId } = useParams(); 
  const Layout = businessCardLayouts[templateId];

  if (!Layout) {
    return (
      <EditorShell>
        <h1 className="text-[1.8rem] text-[#D1CFC0]">Template not found</h1>
        <p className="text-[#AFAFAF]">"{templateId}" doesn't match any business card template yet.</p>
      </EditorShell>
    );
  }

  return (
    <EditorShell>
      <Layout />
    </EditorShell>
  );
}

export default BusinessCardEditor;