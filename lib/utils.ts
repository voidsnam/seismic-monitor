import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import axios from 'axios';
import * as WebBrowser from 'expo-web-browser';

export const openURL = async (url: string) => {
  try {
    await WebBrowser.openBrowserAsync(url);
  } catch (error) {
    console.error('Failed to open URL:', error);
  }
};

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}


export async function fetchLatestEarthquake() {
  try {
    const response = await axios.get(
      'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson',
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error('Error fetching earthquake data:', error);
    throw error;
  }
}

export async function fetchLast30Days() {
  try {
    const response = await axios.get(
      'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_month.geojson',
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data.features || [];
  } catch (error) {
    console.error('Error fetching earthquake data:', error);
    throw error;
  }
}

export async function fetchEarthquakeByYear(year: number) {
  if (!year) {
    year = new Date().getFullYear();
  }
  const  yearplus = year + 1;
  const startTime = `${year}-01-01T00:00:00.000Z`;
  const endTime =   `${yearplus}-01-01T00:00:00.000Z`;
  const url = `https://earthquake.usgs.gov/fdsnws/event/1/query.geojson?endtime=${endTime}&minsig=600&starttime=${startTime}`;

  try {
    const response = await axios.get(
      url,
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data.features || [];
  } catch (error) {
    console.error('Error fetching earthquake data:', error);
    throw error;
  }
}