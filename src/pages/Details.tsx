import { IonBackButton, IonButton, IonButtons, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonContent, IonFooter, IonHeader, IonIcon, IonImg, IonItem, IonLabel, IonModal, IonPage, IonTitle, IonToolbar, useIonViewWillEnter } from '@ionic/react';
import { bodyOutline, clipboardOutline, starHalfOutline, trophyOutline } from 'ionicons/icons';
import React, { useState } from 'react';
import { RouteComponentProps } from 'react-router';
import useApi, { DetailsResult } from '../hooks/useAPI';



const Details: React.FC<RouteComponentProps<{ id: string }>> = ({ match }) => {
    const { getDetails } = useApi()
    const [information, setInformation] = useState<DetailsResult | null>(null)
    useIonViewWillEnter(() => {
        const loadDetails = async () => {
            const id = match.params.id
            const data = await getDetails(id)
            setInformation(data)
            console.log(data)
        }
        loadDetails();
    })


    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonButtons slot='start'>
                        <IonBackButton defaultHref='/movies'></IonBackButton>
                    </IonButtons>
                    <IonTitle>{information?.Genre}</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent>
                {information && (
                    <IonCard>
                        <IonCardHeader>
                            <IonCardTitle>{information.Title}</IonCardTitle>
                            <IonCardSubtitle>{information.Year}</IonCardSubtitle>
                        </IonCardHeader>
                        <IonCardContent>
                            <IonImg src={information.Poster} />
                            <IonItem lines='none'>
                                <IonIcon icon={starHalfOutline} slot='start' color='warning' />
                                <IonLabel>{information.imdbRating}</IonLabel>
                            </IonItem>
                        </IonCardContent>
                    </IonCard>
                )}

                <IonModal trigger='open-modal' initialBreakpoint={.25} breakpoints={[0, .25, .5, .75]}>
                    <IonContent className="ion-padding">
                       <IonItem lines='none'>
                            <IonIcon icon={clipboardOutline} slot='start' />
                            <IonLabel className='ion-text-wrap'>{information?.Director}</IonLabel>
                       </IonItem>
                       <IonItem lines='none'>
                            <IonIcon icon={bodyOutline} slot='start' />
                            <IonLabel className='ion-text-wrap'>{information?.Actors}</IonLabel>
                       </IonItem>
                       <IonItem lines='none'>
                            <IonIcon icon={trophyOutline} slot='start' />
                            <IonLabel className='ion-text-wrap'>{information?.Awards}</IonLabel>
                       </IonItem>
                       <p className='ion-padding'>{information?.Plot}</p>
                    </IonContent>
                </IonModal>
            </IonContent>
            <IonFooter>
                <IonButton expand='full' id='open-modal'>
                    Show More
                </IonButton>
            </IonFooter>
        </IonPage>
    );
};

export default Details;