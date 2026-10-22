var e=`#include <iostream>
using namespace std;

class DateTime {
  private:
    int year;
    int month;
    int day;

    static const int month_days[13];
    int daysFromBegin();
    void setDateFromDays(int days);

  public:
    DateTime(int _y, int _m, int _d);
    DateTime();

    void print();

    DateTime operator+(int days) {
        DateTime d;
        d.setDateFromDays(this->daysFromBegin() + days);
        return d;
    }
};

const int DateTime::month_days[13] = {0,  31, 28, 31, 30, 31, 30,
                                      31, 31, 30, 31, 30, 31};

DateTime::DateTime(int _y, int _m, int _d) : year(_y), month(_m), day(_d) {}
DateTime::DateTime() : year(1), month(1), day(1) {}

int isLeap(int year) {
    if (year % 400 == 0 || (year % 4 == 0 && year % 100 != 0)) {
        return 1;
    }
    return 0;
}

void DateTime::setDateFromDays(int days) {
    days++;
    year = 1;
    month = 1;
    day = 1;

    while (true) {
        int leap = isLeap(year);
        if (days < 365 + leap) {
            break;
        }
        days -= 365 + leap;
        year++;
    }

    while (true) {
        if (month_days[month] > days) {
            break;
        }
        days -= month_days[month];
        month++;
    }

    if (days == 0) {
        if (month > 1) {
            month--;
            day = month_days[month];
        } else {
            year--;
            month = 12;
            day = 31;
        }
    } else {
        day = days;
    }
}

int DateTime::daysFromBegin() {
    int days = day - 1;
    int centuries = year / 100;
    int Fcenturies = centuries / 4;

    days += 365 * (year - 1);
    days += year / 4;
    days -= centuries;
    days += Fcenturies;
    for (int i = 0; i < month; i++) {
        days += month_days[i];
    }
    return days;
}

void DateTime::print() {
    cout << year << "/" << month << "/" << day << endl;
}

int main() {
    DateTime d1(2023, 11, 30);
    DateTime d2;

    d1.print();
    d2 = d1 + 50;
    d2.print();

    return 0;
}
`;export{e as default};