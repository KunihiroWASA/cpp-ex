var e=`#include <iostream>
using namespace std;

// 有効なグレゴリオ暦の日付を扱う。計算結果も西暦1年以降とする。
class DateTime {
    long long year;
    int month, day;

    int daysInMonth() const {
        const int monthDays[] = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
        bool leap = year % 400 == 0 || (year % 4 == 0 && year % 100 != 0);
        if (month == 2 && leap) {
            return 29;
        }
        return monthDays[month - 1];
    }

    DateTime shiftedBy(long long days) const {
        DateTime result = *this;
        long long newDay = day + days;

        // 翌月に進むたびに、今の月の日数を差し引く。
        while (newDay > result.daysInMonth()) {
            newDay -= result.daysInMonth();
            ++result.month;
            if (result.month == 13) {
                result.month = 1;
                ++result.year;
            }
        }

        // 前月に戻るたびに、戻った先の月の日数を足す。
        while (newDay < 1) {
            --result.month;
            if (result.month == 0) {
                result.month = 12;
                --result.year;
            }
            newDay += result.daysInMonth();
        }
        result.day = newDay;
        return result;
    }

  public:
    DateTime(int y, int m, int d) : year(y), month(m), day(d) {}
    DateTime() : year(1), month(1), day(1) {}

    DateTime operator+(int days) const {
        return shiftedBy(days);
    }

    DateTime operator-(int days) const {
        long long offset = days;
        return shiftedBy(-offset);
    }

    void print() const {
        cout << year << "/" << month << "/" << day << endl;
    }
};

int main() {
    DateTime d1(2023, 11, 10);
    DateTime d2 = d1 + 51;
    d2.print();         // 2023/12/31
    (d2 - 51).print();  // 2023/11/10
    return 0;
}
`;export{e as default};