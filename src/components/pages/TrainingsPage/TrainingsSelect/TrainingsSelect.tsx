import React, {
  createRef,
  useEffect,
  useMemo,
  useState,
  memo,
  useLayoutEffect,
  MouseEventHandler,
} from "react";
import * as styles from "./TrainingsSelect.module.css";
import { useGlobalContext } from "../../../../context/context";
import { useTrainings } from "../../../../hooks/useTrainings";
import { stack } from "../../../../hooks/useClassName";
import { Link } from "gatsby";
import Picture from "../../../images/Picture/Picture";
import LightPicture from "../../../images/LightPicture/LightPicture";
import { GatsbyImage } from "gatsby-plugin-image";

const buttonTextClose = "Смотреть дальше";
const buttonTextOpen = "Свернуть";
type SelectItemProps = {};

const SelectItem = (item: Queries.WpTraining & { index: number }) => {
  const video = createRef<HTMLVideoElement>();
  const [isPlaying, setIsPlaying] = useState(false);
  const { setIsTrainingModalOpen, setTrainingModalData } = useGlobalContext();
  const videoClickHandler = () => {
    setIsPlaying((prev) => !prev);
  };

  useEffect(() => {
    if (video.current) {
      if (isPlaying) {
        video.current.play();
      } else {
        video.current.pause();
      }
    }
  }, [isPlaying]);
  if (
    !item?.training?.trainingImageKompyuter &&
    !item?.training?.trainingImageTelefon
  )
    return;

  const itemCLickHandler = () => {
    setTrainingModalData(item);
    setIsTrainingModalOpen(true);
  };

  return (
    <li key={item?.date?.toString()} className={styles.item}>
      <button onClick={itemCLickHandler} className={stack(styles.link)}>
        <GatsbyImage
          className={styles.picture}
          image={item?.training?.trainingImageKompyuter?.gatsbyImage}
          alt={item?.training?.trainingImageKompyuter?.altText}
        ></GatsbyImage>
        <div className={styles.item__content}>
          <p
            className={styles.content__title}
            dangerouslySetInnerHTML={{ __html: item?.title || "" }}
          ></p>
          <p
            className={styles.content__price}
            dangerouslySetInnerHTML={{
              __html: item?.training.trainingCzena || "",
            }}
          ></p>
          <p
            className={styles.content__text}
            dangerouslySetInnerHTML={{
              __html: item?.training.trainingKratkoeOpisanie || "",
            }}
          ></p>
        </div>
      </button>
    </li>
  );
};

const openText = "Смотреть дальше";
const closeText = "Свернуть";
const TrainingsSelect = () => {
  const [buttonText, setButtonText] = useState(buttonTextClose);

  const { trainingsPage } = useGlobalContext();
  const [trainings] = useTrainings();

  const [isOpen, setIsOpen] = useState(false);

  const ref = createRef<HTMLUListElement>();
  const screen = createRef<HTMLDivElement>();
const section = createRef<HTMLElement>()
  const [height, setHeight] = useState<number | undefined>(0);
  const [listHeight, setListHeight] = useState<number>();

  useEffect(() => {
    if (isOpen) {
      const listHeight =
        ref?.current?.getBoundingClientRect().height || undefined;
      setHeight(listHeight);
    } else {
      setButtonText(openText);
      setHeight(0);
    }
  }, [isOpen]);

  const clickHandler = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
 
    if (isOpen) {
        setHeight(0)
      setButtonText(openText);
      section.current?.scrollIntoView({ behavior: "smooth" });
    } else {
      setButtonText(closeText);
      setHeight(ref?.current?.getBoundingClientRect().height || undefined)
    }
    setIsOpen((prev) => {
      return !prev;
    });
  };

  return (
    <section ref={section} className={stack("container-new", styles.body)}>
      <h2 className={stack("text-large", styles.title)}>
        {trainingsPage?.wpPage?.trainings?.trainingsSelectZagolovok}
      </h2>
      <p
        className={styles.subtitle}
        dangerouslySetInnerHTML={{
          __html:
            trainingsPage?.wpPage?.trainings?.trainingsSelectPodzagolovok || "",
        }}
      ></p>
      <div
        ref={screen}
        style={{ height: height }}
        className={stack(styles.screen, isOpen && styles.open)}
      >
        <ul ref={ref} className={styles.list}>
          {trainings?.map((item, index) => (
            <SelectItem key={index} {...item} index={index}></SelectItem>
          ))}
        </ul>
        <div id={"select"}></div>
      </div>
      <button
        onClick={clickHandler}
        className={stack("button-primary-new", styles.button)}
      >
        {buttonText}
      </button>
    </section>
  );
};

export default TrainingsSelect;
