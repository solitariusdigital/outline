import { useContext, Fragment, useRef } from "react";
import { StateContext } from "@/context/stateContext";
import classes from "./care.module.scss";
import logo from "@/assets/logo.png";
import { NextSeo } from "next-seo";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import CircleIcon from "@mui/icons-material/Circle";
import Image from "next/image";
import { applyFontToEnglishWords } from "@/services/utility";

export default function Care() {
  const { language, setLanguage } = useContext(StateContext);
  const { languageType, setLanguageType } = useContext(StateContext);

  const targetBox = useRef(null);

  const scrollToDivBox = () => {
    if (targetBox.current) {
      targetBox.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const texts = [
    {
      title: "راهنمای مراقبت پس از تزریق فیلر",
      text: [
        "خودداری از لمس و فشار: از لمس، فشار یا ماساژ ناحیه تزریق شده پرهیز کنید.",
        " نوشیدن آب کافی: مصرف مقدار زیادی آب به روند بهبودی کمک کرده و فیلر را در جای خود نگه می‌دارد.",
        "پرهیز از مواد آرایشی: تا 24 ساعت پس از تزریق از استفاده از مواد آرایشی در ناحیه درمان خودداری کنید.",
        "اجتناب از ورزش شدید: تا 48 ساعت پس از تزریق از فعالیت‌های ورزشی شدید و تعریق زیاد خودداری کنید.",
        "پرهیز از حرارت و سرما: از قرار گرفتن در معرض حرارت زیاد (مانند حمام داغ و سونا) یا سرمای شدید (مانند یخ) پرهیز کنید.",
        "مصرف الکل و داروهای رقیق‌کننده: تا 24 ساعت پس از تزریق از مصرف الکل و داروهایی که باعث رقیق شدن خون می‌شوند (مانند آسپرین) خودداری کنید.",
        "شستشوی ناحیه: ناحیه تزریق شده را تا 12 ساعت با آب گرم نشویید.",
        "پرهیز از بوسه لب: تا 24 ساعت پس از تزریق از بوسه لب خودداری کنید.",
      ],
    },
    {
      title: "راهنمای مراقبت پس از تاتو",
      text: [
        "تا 48 ساعت به محل ليزر شده آب نزنيد.",
        "تا 3 روز پماد هاي تجويز شده را هر 12 ساعت يكبار به محل ليزر شده بزنيد و در موارد ذكر شده توسط پزشك پانسمان شود. ",
        "پس از 3 روز از پماد ترميم كننده روزي 2 بار و هر 2 ساعت ضد آفتاب استفاده كنيد.",
        "محل ليزر شده را دستكاري نكنيد.",
      ],
    },
    {
      title: "راهنمای مراقبت پس از ليزر Qswich",
      text: [
        "حداقل 6 ساعت به محل لیزر شده آب نزنید.",
        "از کرم های آبرسان فاقد چربی روزی 2 بار استفاده کنید.",
        "به طور مرتب از ضد آفتاب فاقد چربی استفاده کنید.",
        "24 ساعت قبل از جلسه بعدی موضع را شیو کنید.",
      ],
    },
  ];

  return (
    <Fragment>
      <NextSeo
        title={language ? "راهنمای مراقبت" : "Care Guide"}
        description={language ? "کلینیک پزشکی" : "Medical Clinic"}
        canonical="https://outlinecommunity.com/care"
        openGraph={{
          type: "website",
          locale: "fa_IR",
          url: "https://outlinecommunity.com/care",
          title: language ? "راهنمای مراقبت" : "Care Guide",
          description: language ? "کلینیک پزشکی" : "Medical Clinic",
          siteName: "Outline Community",
          images: {
            url: logo,
            width: 1200,
            height: 630,
            alt: "اوت‌لاین",
          },
        }}
        robotsProps={{
          maxSnippet: -1,
          maxImagePreview: "large",
          maxVideoPreview: -1,
        }}
      />
      <section
        className={classes.container}
        style={{
          fontFamily: language ? "Yekan-Regular" : "Titillium-Light",
          direction: "rtl",
        }}
      >
        <div className={classes.imageBox}>
          <div className="fadeOverlayTop"></div>
          <Image
            src="https://bucket.outlinecommunity.com/resources/wave.jpg"
            alt="Care"
            fill
            style={{ objectFit: "cover" }}
            as="image"
            priority
          />
          <div className={classes.title}>
            <h1>{language ? "راهنمای مراقبت" : "Care Guide"}</h1>
          </div>
          <div className={classes.scrollDown} onClick={() => scrollToDivBox()}>
            <KeyboardArrowDownIcon
              className="iconSite"
              sx={{ fontSize: 50, color: "white" }}
            />
          </div>
          <div className="fadeOverlayBottom"></div>
        </div>
        <div className={classes.box} ref={targetBox}>
          <div className={classes.content}>
            {texts.map((section, sectionIndex) => (
              <div key={sectionIndex}>
                <h2
                  className={classes.title}
                  style={{
                    fontFamily: "Yekan-Light",
                  }}
                  dangerouslySetInnerHTML={{
                    __html: applyFontToEnglishWords(
                      section.title,
                      "Titillium-Thin",
                      languageType,
                    ),
                  }}
                ></h2>
                {section.text.map((item, index) => (
                  <div className={classes.row} key={`${sectionIndex}-${index}`}>
                    <CircleIcon className={classes.icon} sx={{ fontSize: 6 }} />

                    <h3
                      style={{
                        fontFamily: "Yekan-Light",
                      }}
                      dangerouslySetInnerHTML={{
                        __html: applyFontToEnglishWords(
                          item.trim(),
                          "Titillium-Thin",
                          languageType,
                        ),
                      }}
                    ></h3>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <button onClick={() => window.open(`tel:+989106100914`, "_self")}>
          <span
            style={{
              fontFamily: "Yekan-Regular",
            }}
          >
            مشاوره و اطلاعات بیشتر
          </span>
        </button>
        <div className={classes.scrollUp} onClick={() => scrollToDivBox()}>
          <KeyboardArrowUpIcon
            className="iconSite"
            sx={{ fontSize: 50, color: "white" }}
          />
        </div>
      </section>
    </Fragment>
  );
}
